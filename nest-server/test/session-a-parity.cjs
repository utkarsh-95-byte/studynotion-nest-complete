const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { request } = require('node:https');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { connection, ids, checksum } = require('./session-a-fixtures.cjs');

const legacy = createRequire(resolve(__dirname, '../../server/package.json'));
const mongoose = legacy('mongoose');
legacy('./routes/profile');
legacy('./routes/Course');
const controller = legacy('./controllers/Course');

async function expressDetails(id) {
  let reply;
  const response = {
    status(code) { this.code = code; return this; },
    json(body) { reply = { status: this.code, body }; },
  };
  await controller.getCourseDetails({ body: { courseId: String(id) } }, response);
  return reply;
}

function nestDetails(id) {
  const body = JSON.stringify({ courseId: String(id) });
  return new Promise((resolve, reject) => {
    const req = request('https://localhost:5444/api/v1/course/getCourseDetails', {
      family: 4,
      method: 'POST',
      ca: readFileSync(process.env.SESSION_A_TLS_CERT),
      headers: {
        Origin: 'https://localhost:5444',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    }, (response) => {
      let bytes = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => { bytes += chunk; });
      response.on('error', reject);
      response.on('end', () => {
        try { resolve({ status: response.statusCode, body: JSON.parse(bytes) }); }
        catch (error) { reject(error); }
      });
    });
    req.setTimeout(8000, () => req.destroy(new Error('Nest comparison timed out')));
    req.on('error', reject);
    req.end(body);
  });
}

function comparable({ body }) {
  const { courseDetails, totalDuration } = body.data;
  return {
    course: String(courseDetails._id),
    title: courseDetails.courseName,
    duration: totalDuration,
    sections: courseDetails.courseContent.map((section) => ({
      id: String(section._id),
      name: section.sectionName,
      lessons: section.subSection.map(({ _id, title, timeDuration }) => ({
        id: String(_id), title, timeDuration,
      })),
    })),
  };
}

async function main() {
  const snapshot = connection('dev');
  try {
    await mongoose.connect(process.env.SESSION_A_MONGO_URI, { serverSelectionTimeoutMS: 15000 });
    const before = await checksum(snapshot.db());
    const [former, current] = await Promise.all([expressDetails(ids.course), nestDetails(ids.course)]);
    assert.equal(former.status, 200, 'Express published details');
    assert.equal(current.status, 200, 'Nest published details');
    assert.deepEqual(comparable(former), comparable(current));
    assert.equal((await expressDetails(ids.draft)).status, 200);
    assert.equal((await nestDetails(ids.draft)).status, 404);
    assert.deepEqual(await checksum(snapshot.db()), before);
    console.log('Published course metadata, curriculum and duration match. Nest hides drafts. No record drift.');
  } finally {
    await Promise.all([mongoose.disconnect(), snapshot.close()]);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
