const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { hash } = require('bcrypt');
const { mongo, Types } = require('mongoose');

const oid = (n) => new Types.ObjectId(n.toString(16).padStart(24, '0'));
const ids = {
  learner: oid(101),
  stranger: oid(102),
  teacher: oid(103),
  otherTeacher: oid(104),
  course: oid(201),
  draft: oid(202),
  section: oid(301),
  draftSection: oid(302),
  lesson: oid(401),
  second: oid(402),
  draftLesson: oid(403),
  asset: oid(501),
  oldAsset: oid(502),
};
const fixtureTag = 'studynotion-session-a';
const clipName = 'e4f44912-009a-4e34-ae9d-b36f65d4fe26.mp4';

function connection(mode) {
  const uri = process.env.SESSION_A_MONGO_URI;
  const match = /^mongodb:\/\/(studynotion_(dev|test)):[a-f0-9]{64}@127\.0\.0\.1:27028\/\1\?directConnection=true&replicaSet=studynotion$/.exec(uri ?? '');
  assert(match && (!mode || match[2] === mode), 'Expected a dedicated loopback Session A database');
  return new mongo.MongoClient(uri, { serverSelectionTimeoutMS: 15000, maxPoolSize: 5 });
}

async function records() {
  const password = process.env.SESSION_A_FIXTURE_PASSWORD;
  assert.match(password, /^[a-f0-9]{48}$/);
  const encrypted = await hash(password, 10);
  const account = (id, firstName, email, accountType, courses = []) => ({
    _id: id, firstName, lastName: 'Synthetic', email, accountType, courses, password: encrypted, active: true, approved: true,
  });
  return {
    users: [
      account(ids.learner, 'Enrolled', 'enrolled@example.test', 'Student', [ids.course]),
      account(ids.stranger, 'Foreign', 'foreign@example.test', 'Student'),
      account(ids.teacher, 'Owner', 'teacher@example.test', 'Instructor'),
      account(ids.otherTeacher, 'Foreign', 'other-teacher@example.test', 'Instructor'),
    ],
    courses: [
      { _id: ids.course, instructor: ids.teacher, status: 'Published', courseName: 'Synthetic study course', courseDescription: 'A local course for playback verification.', whatYouWillLearn: 'Open and seek a protected lesson.', courseContent: [ids.section], studentsEnroled: [ids.learner], price: 0, createdAt: new Date('2026-12-21') },
      { _id: ids.draft, instructor: ids.teacher, status: 'Draft', courseName: 'Synthetic draft course', courseDescription: 'Instructor draft.', courseContent: [ids.draftSection], price: 0 },
    ],
    sections: [
      { _id: ids.section, sectionName: 'Session A lessons', subSection: [ids.lesson, ids.second] },
      { _id: ids.draftSection, sectionName: 'Draft material', subSection: [ids.draftLesson] },
    ],
    subsections: [
      { _id: ids.lesson, title: 'Private synthetic video', description: 'Synthetic playback and seeking.', timeDuration: '12', mediaRevision: 2, videoUrl: '/uploads/previous-public-clip.mp4' },
      { _id: ids.second, title: 'Lesson awaiting media approval', description: 'A lesson without an eligible clip.', timeDuration: '12', videoUrl: '/uploads/unverified.mp4' },
      { _id: ids.draftLesson, title: 'Draft content', timeDuration: '5' },
    ],
    courseprogresses: [
      { _id: oid(601), courseID: ids.course, userId: ids.learner, completedVideos: [ids.second, ids.draftLesson] },
      { _id: oid(602), courseID: ids.course, userId: ids.stranger, completedVideos: [ids.lesson] },
    ],
    private_media: [
      { _id: ids.asset, course: ids.course, section: ids.section, lesson: ids.lesson, revision: 2, file: clipName, state: 'eligible', previousDelivery: 'never-public' },
      { _id: ids.oldAsset, course: ids.course, section: ids.section, lesson: ids.lesson, revision: 1, file: clipName, state: 'withdrawn', previousDelivery: 'disabled' },
    ],
    course_grants: [
      { _id: oid(701), actor: ids.learner, course: ids.course, ground: 'manual', reference: 'synthetic-approval', active: false },
    ],
  };
}

async function seed(db, reset = false) {
  for (const [name, documents] of Object.entries(await records())) {
    const collection = db.collection(name);
    for (const doc of documents) {
      const existing = await collection.findOne({ _id: doc._id });
      assert(!existing || existing.fixtureTag === fixtureTag, 'Fixture IDs collide with other data');
      const fields = { ...doc, fixtureTag };
      if (reset) await collection.replaceOne({ _id: doc._id, fixtureTag }, fields, { upsert: true });
      else await collection.updateOne({ _id: doc._id, fixtureTag }, { $setOnInsert: fields }, { upsert: true });
    }
  }
}

async function checksum(db) {
  const manifest = {};
  for (const name of Object.keys(await records())) {
    const rows = await db.collection(name).find({ fixtureTag }, {
      projection: { password: 0, token: 0, sessionVersion: 0 },
    }).sort({ _id: 1 }).toArray();
    manifest[name] = { rows: rows.length, sha256: createHash('sha256').update(JSON.stringify(rows)).digest('hex') };
  }
  return manifest;
}

async function main() {
  const client = connection();
  const db = client.db();
  try {
    assert(await readFile(join(process.env.SESSION_A_MEDIA_DIR, clipName)).then((bytes) => bytes.length > 5000));
    await seed(db, process.argv.includes('--reset-fixtures'));
    console.log(JSON.stringify(await checksum(db), null, 2));
  } finally {
    await client.close();
  }
}
if (require.main === module) main().catch((error) => {
  console.error(error.name + ': ' + (error.codeName ?? error.message));
  process.exitCode = 1;
});

module.exports = { ids, oid, fixtureTag, clipName, connection, checksum };
