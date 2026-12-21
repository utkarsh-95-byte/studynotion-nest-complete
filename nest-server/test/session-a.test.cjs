const assert = require('node:assert/strict');
const https = require('node:https');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { JwtService } = require('@nestjs/jwt');
const { ids, oid, fixtureTag, clipName, connection, checksum } = require('./session-a-fixtures.cjs');
const { parseRange } = require('../dist/session-a/private-media.controller.js');
const origin = process.env.SESSION_A_ORIGIN;
const details = '/api/v1/course/getCourseDetails';
const full = '/api/v1/course/getFullCourseDetails';
const media = '/api/v1/media/' + ids.asset;
const password = process.env.SESSION_A_FIXTURE_PASSWORD;

function request(path, { method = 'GET', cookie, body, headers = {} } = {}) {
  assert.equal(origin, 'https://localhost:5444');
  const json = body === undefined ? undefined : JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = https.request(origin + path, {
      ca: readFileSync(process.env.SESSION_A_TLS_CERT),
      family: 4, method,
      headers: {
        ...(method === 'POST' ? { Origin: origin } : {}),
        ...(cookie ? { Cookie: cookie } : {}),
        ...(json ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(json) } : {}),
        ...headers,
      },
    }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('error', reject);
      res.on('end', () => {
        const bytes = Buffer.concat(chunks);
        const body = res.headers['content-type']?.includes('application/json') && bytes.length ? JSON.parse(bytes) : null;
        resolve({ status: res.statusCode, headers: res.headers, bytes, body });
      });
    });
    req.setTimeout(6000, () => req.destroy(new Error('Request timed out')));
    req.on('error', reject);
    req.end(json);
  });
}

const post = (path, body, cookie, headers) => request(path, { method: 'POST', body, cookie, headers });
const course = (path, id, cookie) => post(path, { courseId: String(id) }, cookie);

async function login(name, credentials = password) {
  const response = await post('/api/v1/auth/login', { email: name + '@example.test', password: credentials });
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert(!('token' in response.body));
  const setCookie = response.headers['set-cookie'][0];
  assert.match(setCookie, /^__Host-studynotion=/);
  for (const attribute of ['Secure', 'HttpOnly', 'SameSite=Strict', 'Path=/']) assert(setCookie.includes(attribute));
  return setCookie.split(';')[0];
}

test('range parsing bounds open, suffix, malformed and multiple ranges', () => {
  assert.deepEqual(parseRange('bytes=2-5', 10), { start: 2, end: 5 });
  assert.deepEqual(parseRange('bytes=-3', 10), { start: 7, end: 9 });
  assert.deepEqual(parseRange('bytes=3-', 10), { start: 3, end: 9 });
  assert.equal(parseRange('bytes=-0', 10), null);
  assert.equal(parseRange('bytes=5-2', 10), null);
  assert.equal(parseRange('bytes=0-1,2-3', 10), null);
  assert.deepEqual(parseRange('bytes=0-', 10_000_000), { start: 0, end: 8_388_607 });
});


test('mid-stream authorization failure stops delivery at the next chunk', { skip: !origin }, async () => {
  const { EventEmitter } = require('node:events');
  const { NotFoundException } = require('@nestjs/common');
  const { PrivateMediaController } = require('../dist/session-a/private-media.controller.js');
  const actor = { id: 'local-fixture-session', account: { _id: ids.learner } };
  const sessions = { resolve: async () => actor };
  let revoked = false;
  const access = {
    media: async () => {
      if (revoked) throw new NotFoundException();
      return { revision: 2, file: clipName };
    },
  };
  const response = Object.assign(new EventEmitter(), {
    headersSent: false,
    sent: 0,
    status() { return this; },
    set() { return this; },
    write(chunk) {
      revoked = true;
      this.headersSent = true;
      this.sent += chunk.length;
      return true;
    },
    destroy() { this.aborted = true; },
    end() { this.ended = true; },
  });
  const controller = new PrivateMediaController(sessions, access);
  await controller.get(String(ids.asset), { headers: {}, method: 'GET' }, response);
  assert.equal(response.sent, 128 * 1024);
  assert.equal(response.aborted, true);
  assert.equal(response.ended, undefined);
});
test('Session A API and MongoDB on isolated synthetic fixtures', async (t) => {
  const client = connection('test');
  const db = client.db();
  const user = { _id: ids.learner, fixtureTag };
  const courseRow = { _id: ids.course, fixtureTag };
  const grants = db.collection('course_grants');
  const sessions = db.collection('browser_sessions');
  const original = await checksum(db);
  const enrolled = await login('enrolled');
  const foreign = await login('foreign');
  const owner = await login('teacher');
  const otherTeacher = await login('other-teacher');

  try {
    await t.test('conventional account, cart and support endpoints use the same browser session', async () => {
      assert.equal((await request('/api/v1/cart')).status, 401);
      assert.equal((await request('/api/v1/account/enrollments', { cookie: enrolled })).status, 200);
      assert.equal((await request('/api/v1/cart', { cookie: foreign })).status, 200);
      assert.equal((await request('/api/v1/support/operator/cases', { cookie: foreign })).status, 403);
      const path = '/api/v1/account/profile';
      const names = { firstName: 'Foreign', lastName: 'Synthetic' };
      assert.equal((await post(path, names, foreign, { Origin: 'https://foreign.example.test' })).status, 403);
      assert.equal((await post(path, { ...names, accountType: 'Admin' }, foreign)).status, 400);
      const updated = await post(path, names, foreign);
      assert.equal(updated.status, 200);
      assert.equal(updated.body.user.accountType, 'Student');
    });

    await t.test('only an enrolled student records the linked lesson, once', async () => {
      const path = '/api/v1/account/progress';
      const collection = db.collection('courseprogresses');
      const filter = { userId: ids.learner, courseID: ids.course, fixtureTag };
      const previous = await collection.findOne(filter);
      const account = await db.collection('users').findOne(user, { projection: { commerceFence: 1 } });
      const record = await db.collection('courses').findOne(courseRow, { projection: { commerceFence: 1 } });
      const selection = { courseId: String(ids.course), sectionId: String(ids.section), subsectionId: String(ids.lesson) };
      try {
        assert.equal((await post(path, selection, foreign)).status, 404);
        assert.equal((await post(path, selection, owner)).status, 404);
        assert.equal((await post(path, { ...selection, sectionId: String(ids.draftSection) }, enrolled)).status, 404);
        const results = await Promise.all([post(path, selection, enrolled), post(path, selection, enrolled)]);
        for (const result of results) assert.equal(result.status, 200);
        const progress = await collection.findOne(filter);
        assert.equal(progress.completedVideos.filter((id) => id.equals(ids.lesson)).length, 1);
      } finally {
        await collection.updateOne(filter, { $set: { completedVideos: previous.completedVideos } });
        await db.collection('users').updateOne(user, account.commerceFence === undefined
          ? { $unset: { commerceFence: '' } } : { $set: { commerceFence: account.commerceFence } });
        await db.collection('courses').updateOne(courseRow, record.commerceFence === undefined
          ? { $unset: { commerceFence: '' } } : { $set: { commerceFence: record.commerceFence } });
      }
    });

    await t.test('replica set, indexes and committed/aborted transactions', async () => {
      const hello = await db.command({ hello: 1 });
      assert.equal(hello.setName, 'studynotion');
      assert.equal(hello.isWritablePrimary, true);
      assert((await db.collection('browser_sessions').indexes()).some((index) => index.expireAfterSeconds === 0));
      assert((await grants.indexes()).some((index) => index.unique && index.key.ground === 1));
      const transactions = db.collection('fixture_transaction_checks');
      await transactions.createIndex({ attempt: 1 }, { unique: true });
      const session = client.startSession();
      const marker = { attempt: Date.now() };
      try {
        await assert.rejects(session.withTransaction(async () => {
          await transactions.insertOne(marker, { session });
          throw Error('planned abort');
        }), /planned abort/);
        assert.equal(await transactions.countDocuments(marker), 0);
        await session.withTransaction(() => transactions.insertOne(marker, { session }));
        assert.equal(await transactions.countDocuments(marker), 1);
        await transactions.deleteOne(marker);
      } finally { await session.endSession(); }
    });

    await t.test('public projection, authentication and scoped learner/instructor details', async () => {
      const guest = await course(details, ids.course);
      assert.equal(guest.status, 200);
      const body = guest.body.data;
      assert.equal(body.courseDetails.courseName, 'Synthetic study course');
      assert.equal(body.courseDetails.enrollmentCount, 1);
      for (const field of ['password', 'email', 'videoUrl', 'studentsEnroled', 'completedVideos']) assert(!JSON.stringify(body).includes(field));
      assert.equal((await course(details, ids.draft)).status, 404);
      assert.equal((await course(details, ids.course, '__Host-studynotion=invalid')).status, 401);
      assert.equal((await course(details, 'bad')).status, 400);
      assert.equal((await course(full, ids.course)).status, 401);
      assert.equal((await course(full, ids.course, foreign)).status, 404);
      assert.equal((await course(full, ids.draft, enrolled)).status, 404);
      assert.equal((await course(full, ids.draft, owner)).status, 200);
      assert.equal((await course(full, ids.course, otherTeacher)).status, 404);
      const allowed = await course(full, ids.course, enrolled);
      assert.equal(allowed.status, 200);
      assert.deepEqual(allowed.body.data.completedVideos, [String(ids.second)]);
      const lessons = allowed.body.data.courseDetails.courseContent[0].subSection;
      assert.equal(lessons[0].videoUrl, media);
      assert.equal(lessons[1].videoUrl, undefined);
      assert.equal((await post(details, { courseId: String(ids.course) }, enrolled, { Authorization: 'Bearer stale' })).status, 401);
      assert.equal((await post(full, { courseId: String(ids.course) }, enrolled, { Origin: 'https://example.test' })).status, 403);
      const samples = [];
      for (let n = 0; n < 20; n++) {
        const before = performance.now();
        assert.equal((await course(full, ids.course, enrolled)).status, 200);
        samples.push(performance.now() - before);
      }
      samples.sort((a, b) => a - b);
      t.diagnostic('Exploratory full-details p95, n=20: ' + Math.round(samples[18]) + ' ms');
    });

    await t.test('authorized GET and HEAD ranges, private bytes and disabled routes', async () => {
      const clip = readFileSync(join(process.env.SESSION_A_MEDIA_DIR, clipName));
      const response = await request(media, { cookie: enrolled, headers: { Range: 'bytes=100-199' } });
      assert.equal(response.status, 206);
      assert.deepEqual(response.bytes, clip.subarray(100, 200));
      assert.equal(response.headers['content-range'], 'bytes 100-199/' + clip.length);
      assert.equal(response.headers['cache-control'], 'private, no-store');
      assert.deepEqual((await request(media, { cookie: enrolled })).bytes, clip);
      const head = await request(media, { method: 'HEAD', cookie: enrolled, headers: { Range: 'bytes=-50' } });
      assert.equal(head.status, 206);
      assert.equal(head.headers['content-length'], '50');
      assert.equal(head.bytes.length, 0);
      assert.equal((await request(media, { cookie: enrolled, headers: { Range: 'bytes=2-1' } })).status, 416);
      for (const cookie of [undefined, foreign]) {
        const denied = await request(media, { method: 'HEAD', cookie, headers: { Range: 'bytes=0-4' } });
        assert([401, 404].includes(denied.status));
        assert.equal(denied.headers['content-range'], undefined);
        assert.equal(denied.headers['accept-ranges'], undefined);
        assert.equal(denied.bytes.length, 0);
      }
      assert.equal((await request('/api/v1/media/' + ids.oldAsset, { cookie: enrolled })).status, 404);
      for (const path of ['/uploads/previous-public-clip.mp4', '/graphql', '/socket.io/', '/api/v1/user', '/api/v1/profile/getEnrolledCourses']) {
        assert.equal((await request(path, { cookie: enrolled })).status, 404);
      }
      for (const path of ['/api/v1/payment/capturePayment', '/api/v1/course/updateCourseProgress', '/api/v1/auth/sendotp']) {
        assert.equal((await post(path, {}, enrolled)).status, 404);
      }
    });

    await t.test('revocation and separate grants, parent linkage and source revision', async () => {
      const courses = db.collection('courses');
      const grant = { _id: oid(701), fixtureTag };
      try {
        await courses.updateOne(courseRow, { $pull: { studentsEnroled: ids.learner } });
        assert.equal((await request(media, { cookie: enrolled })).status, 404);
        assert.equal((await course(full, ids.course, enrolled)).status, 404);
        await grants.updateOne(grant, { $set: { active: true } });
        assert.equal((await request(media, { method: 'HEAD', cookie: enrolled })).status, 200);
        await db.collection('courses').updateOne({ _id: ids.draft, fixtureTag }, { $addToSet: { courseContent: ids.section } });
        assert.equal((await request(media, { cookie: enrolled })).status, 404);
        await db.collection('courses').updateOne({ _id: ids.draft, fixtureTag }, { $pull: { courseContent: ids.section } });
        await db.collection('subsections').updateOne({ _id: ids.lesson, fixtureTag }, { $set: { mediaRevision: 3 } });
        assert.equal((await request(media, { cookie: enrolled })).status, 404);
      } finally {
        await db.collection('subsections').updateOne({ _id: ids.lesson, fixtureTag }, { $set: { mediaRevision: 2 } });
        await db.collection('courses').updateOne({ _id: ids.draft, fixtureTag }, { $pull: { courseContent: ids.section } });
        await courses.updateOne(courseRow, { $addToSet: { studentsEnroled: ids.learner } });
        await grants.updateOne(grant, { $set: { active: false } });
      }
    });

    await t.test('JWT expiry at equality, live account state, password change and logout', async () => {
      const jwt = new JwtService({ secret: process.env.JWT_SECRET });
      const claims = jwt.decode(enrolled.split('=')[1]);
      const expired = jwt.sign({ sub: claims.sub, jti: claims.jti, exp: Math.floor(Date.now() / 1000) }, {
        audience: 'studynotion-browser', issuer: 'studynotion-nest', algorithm: 'HS256',
      });
      assert.equal((await request(media, { cookie: '__Host-studynotion=' + expired })).status, 401);
      const users = db.collection('users');
      const saved = await users.findOne(user);
      const newPassword = password + 'A';
      try {
        await users.updateOne(user, { $set: { active: false } });
        assert.equal((await course(full, ids.course, enrolled)).status, 401);
        await users.updateOne(user, { $set: { active: true, accountType: 'Instructor' } });
        const learnerToken = jwt.decode((await login('enrolled')).split('=')[1]);
        assert.equal((await sessions.findOne({ id: learnerToken.jti })).role, 'Instructor');
        await users.updateOne(user, { $set: { accountType: 'Student' } });
        const old = await login('enrolled');
        const changing = await login('enrolled');
        assert.equal((await post('/api/v1/auth/changepassword', { oldPassword: password, newPassword }, changing)).status, 200);
        assert.equal((await request(media, { cookie: old })).status, 401);
        const fresh = await login('enrolled', newPassword);
        assert.equal((await post('/api/v1/auth/logout', undefined, fresh)).status, 200);
        assert.equal((await request(media, { cookie: fresh })).status, 401);
      } finally {
        await users.replaceOne(user, saved);
        await sessions.deleteMany({ actor: ids.learner });
      }
    });
    assert.deepEqual(await checksum(db), original);
  } finally {
    await sessions.deleteMany({ actor: { $in: [ids.learner, ids.stranger, ids.teacher, ids.otherTeacher] } });
    await client.close();
  }
});
