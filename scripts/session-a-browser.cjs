const assert = require('node:assert/strict');
const { createHash, randomUUID, X509Certificate } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { connection, ids } = require('../nest-server/test/session-a-fixtures.cjs');

async function main() {
  const origin = process.env.SESSION_A_ORIGIN;
  assert.equal(origin, 'https://localhost:5444', 'Use the isolated test origin');
  const cert = new X509Certificate(readFileSync(process.env.SESSION_A_TLS_CERT));
  const publicKey = cert.publicKey.export({ type: 'spki', format: 'der' });
  const pin = createHash('sha256').update(publicKey).digest('base64');
  const { chromium } = require(process.env.SESSION_A_PLAYWRIGHT);
  const browser = await chromium.launch({
    channel: 'msedge',
    args: ['--ignore-certificate-errors-spki-list=' + pin],
  });
  const page = await browser.newPage();
  const foreignRequests = [];
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.route('**/*', (route) => {
    if (route.request().url().startsWith(origin + '/')) return route.continue();
    foreignRequests.push(new URL(route.request().url()).origin);
    return route.abort();
  });
  try {
    await page.goto(origin);
    await page.getByRole('link', { name: /Synthetic study course/ }).click();
    await page.getByText('A local course for playback verification.', { exact: true }).first().waitFor();
    await page.getByRole('link', { name: 'Sign in to open lessons' }).click();
    await page.getByPlaceholder('Enter email address').fill('enrolled@example.test');
    await page.getByPlaceholder('Enter Password').fill(process.env.SESSION_A_FIXTURE_PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('link', { name: /Synthetic study course/ }).click();
    await page.getByRole('link', { name: 'Open lessons' }).click();

    const playbackPath = page.url();
    const video = page.locator('video');
    await video.waitFor();
    await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2);
    const before = performance.now();
    await video.evaluate(async (element) => {
      element.muted = true;
      await element.play();
      await new Promise((resolve) => {
        element.addEventListener('seeked', resolve, { once: true });
        element.currentTime = 8;
      });
    }, undefined, { timeout: 8000 });
    assert(await video.evaluate((element) => element.currentTime >= 8 && element.currentTime < 12));
    console.log('Edge playback and seek passed (' + Math.round(performance.now() - before) + ' ms, one run)');

    await page.reload();
    await video.waitFor();
    assert(await page.evaluate(() => localStorage.getItem('token') === null && !document.cookie.includes('studynotion')));
    await page.getByRole('button', { name: 'Sign out' }).click();
    await page.getByRole('link', { name: 'Sign in', exact: true }).click();
    await page.getByPlaceholder('Enter email address').fill('foreign@example.test');
    await page.getByPlaceholder('Enter Password').fill(process.env.SESSION_A_FIXTURE_PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('link', { name: /Synthetic study course/ }).waitFor();
    await page.goto(playbackPath);
    await page.getByText('This course is unavailable to your session.').waitFor();
    assert.equal(await video.count(), 0);
    assert.deepEqual(pageErrors, []);
    assert.deepEqual(foreignRequests, []);
    await page.getByRole('button', { name: 'Sign out' }).click();
    console.log('Edge session restore, client token isolation, foreign-account denial and local-only requests passed');

    const client = connection('test');
    const db = client.db();
    const ObjectId = ids.learner.constructor;
    const student = new ObjectId();
    const course = new ObjectId();
    const email = 'browser-' + randomUUID() + '@example.test';
    try {
      const { password } = await db.collection('users').findOne({ _id: ids.learner });
      await db.collection('users').insertOne({
        _id: student, email, password, firstName: 'Browser', lastName: 'Student', accountType: 'Student',
      });
      await db.collection('courses').insertOne({
        _id: course, instructor: ids.teacher, status: 'Published', courseName: 'Browser checkout course',
        courseDescription: 'Synthetic purchase flow', courseContent: [], studentsEnroled: [], price: 75,
        createdAt: new Date(),
      });
      await page.getByRole('link', { name: 'Sign in', exact: true }).click();
      await page.getByPlaceholder('Enter email address').fill(email);
      await page.getByPlaceholder('Enter Password').fill(process.env.SESSION_A_FIXTURE_PASSWORD);
      await page.getByRole('button', { name: 'Sign In' }).click();
      await page.getByRole('link', { name: /Browser checkout course/ }).click();
      await page.getByRole('link', { name: 'Add to cart' }).click();
      await page.getByRole('button', { name: 'Add Browser checkout course' }).click();
      await page.getByRole('button', { name: 'Review current prices' }).click();
      await page.getByText(/Total ₹75.00/).waitFor();
      await page.getByRole('button', { name: 'Confirm simulated checkout' }).click();
      await page.getByRole('link', { name: 'Open simulated order' }).click();
      const orderUrl = page.url();
      await page.getByRole('button', { name: 'Simulate payment' }).click();
      await page.getByText(/Simulated order · captured/).waitFor();
      await page.getByRole('link', { name: 'My learning' }).click();
      await page.getByRole('link', { name: 'Browser checkout course' }).waitFor();
      await page.goto(orderUrl);
      await page.getByRole('button', { name: 'Review course refund' }).click();
      await page.getByRole('button', { name: 'Confirm simulated refund' }).click();
      await page.getByText('Refunded ₹75.00').waitFor();
      await page.getByRole('link', { name: 'My learning' }).click();
      await page.getByText('No courses on this page.').waitFor();

      await page.goto(orderUrl);
      await page.getByRole('link', { name: 'Ask support about this order' }).click();
      await page.getByLabel('Summary').fill('Synthetic refund question');
      await page.getByRole('button', { name: 'Preview case' }).click();
      await page.getByText('Includes the selected order.').waitFor();
      await page.getByRole('button', { name: 'Submit case' }).click();
      await page.getByRole('link', { name: 'Synthetic refund question' }).click();
      await page.getByText('open · queued').waitFor();

      await page.getByRole('link', { name: 'Profile', exact: true }).click();
      await page.getByLabel('First name').fill('Verified');
      await page.getByRole('button', { name: 'Save profile' }).click();
      await page.getByText('Profile saved.').waitFor();
      const nextPassword = randomUUID();
      await page.getByLabel('Current password').fill(process.env.SESSION_A_FIXTURE_PASSWORD);
      await page.getByLabel('New password').fill(nextPassword);
      await page.getByRole('button', { name: 'Change password' }).click();
      await page.getByRole('heading', { name: 'Sign in' }).waitFor();
      await page.getByPlaceholder('Enter email address').fill(email);
      await page.getByPlaceholder('Enter Password').fill(nextPassword);
      await page.getByRole('button', { name: 'Sign In' }).click();
      await page.getByRole('button', { name: 'Sign out' }).waitFor();
      await page.getByRole('button', { name: 'Sign out' }).click();
      await page.goto(orderUrl);
      await page.getByRole('heading', { name: 'Sign in' }).waitFor();
      assert.deepEqual(pageErrors, []);
      assert.deepEqual(foreignRequests, []);
      console.log('Edge local checkout, enrollment, refund, support consent and profile flow passed');
    } finally {
      try {
        for (const name of ['commerce_quotes', 'commerce_simulated_payments', 'commerce_orders', 'commerce_reservations', 'support_cases']) {
          await db.collection(name).deleteMany({ owner: student });
        }
        await db.collection('commerce_carts').deleteOne({ _id: student });
        await db.collection('course_grants').deleteMany({ actor: student });
        await db.collection('courseprogresses').deleteMany({ userId: student });
        await db.collection('browser_sessions').deleteMany({ actor: student });
        await db.collection('courses').deleteOne({ _id: course });
        await db.collection('users').deleteOne({ _id: student });
      } finally {
        await client.close();
      }
    }

    const studioClient = connection('test');
    const studioDb = studioClient.db();
    const admin = new ObjectId();
    const instructor = new ObjectId();
    const categoryName = 'Synthetic category ' + randomUUID();
    const adminEmail = 'admin-' + randomUUID() + '@example.test';
    const instructorEmail = 'teacher-' + randomUUID() + '@example.test';
    const signIn = async (email) => {
      await page.goto(origin + '/login');
      await page.getByPlaceholder('Enter email address').fill(email);
      await page.getByPlaceholder('Enter Password').fill(process.env.SESSION_A_FIXTURE_PASSWORD);
      await page.getByRole('button', { name: 'Sign In' }).click();
      await page.getByRole('button', { name: 'Sign out' }).waitFor();
    };
    try {
      const { password } = await studioDb.collection('users').findOne({ _id: ids.learner });
      await studioDb.collection('users').insertMany([
        { _id: admin, email: adminEmail, password, firstName: 'Admin', accountType: 'Admin', approved: true },
        { _id: instructor, email: instructorEmail, password, firstName: 'Instructor', accountType: 'Instructor', approved: true },
      ]);
      await signIn(adminEmail);
      await page.goto(origin + '/account/categories');
      await page.getByLabel('Category name').fill(categoryName);
      await page.getByLabel('Description').fill('Synthetic curriculum');
      await page.getByRole('button', { name: 'Create category' }).click();
      await page.getByRole('heading', { name: categoryName }).waitFor();
      await page.getByRole('button', { name: 'Sign out' }).click();

      await signIn(instructorEmail);
      await page.goto(origin + '/account/studio');
      await page.getByLabel('Course name').fill('Synthetic draft from Edge');
      await page.getByLabel('Description').fill('An instructor-owned draft.');
      await page.getByLabel('Category', { exact: true }).selectOption({ label: categoryName });
      await page.getByLabel('Catalogue price (INR)').fill('100');
      await page.getByRole('button', { name: 'Create draft' }).click();
      await page.getByRole('heading', { name: /Synthetic draft from Edge.*Draft/ }).waitFor();
      const draftUrl = page.url();
      const courseId = draftUrl.split('/').at(-1);
      await page.getByLabel('Course name', { exact: true }).fill('Renamed synthetic draft');
      await page.getByRole('button', { name: 'Save draft details' }).click();
      await page.getByRole('heading', { name: /Renamed synthetic draft.*Draft/ }).waitFor();
      await page.getByLabel('New section name').fill('Introduction');
      await page.getByRole('button', { name: 'Add section' }).click();
      await page.getByLabel('Section name', { exact: true }).fill('Edited introduction');
      await Promise.all([
        page.waitForResponse((res) => res.request().method() === 'POST' &&
          /\/authoring\/courses\/[^/]+\/sections\/[^/]+$/.test(res.url()) && res.status() === 201),
        page.getByRole('button', { name: 'Rename section' }).click(),
      ]);
      await page.waitForFunction(() => Array.from(document.querySelectorAll('input[name="name"]'))
        .some((field) => field.defaultValue === 'Edited introduction'));
      await page.getByLabel('Lesson title', { exact: true }).fill('First lesson');
      await page.getByLabel('Lesson description').fill('A local draft without media');
      await page.getByRole('button', { name: 'Add lesson' }).click();
      await page.getByRole('button', { name: 'Save lesson' }).waitFor();
      await page.getByLabel('Lesson title', { exact: true }).first().fill('Revised lesson');
      await Promise.all([
        page.waitForResponse((res) => res.request().method() === 'POST' &&
          /\/sections\/[^/]+\/lessons\/[^/]+$/.test(res.url()) && res.status() === 201),
        page.getByRole('button', { name: 'Save lesson' }).click(),
      ]);
      await page.waitForFunction(() => Array.from(document.querySelectorAll('input[name="title"]'))
        .some((field) => field.defaultValue === 'Revised lesson'));
      const stale = await page.evaluate(async (id) => (await fetch('/api/v1/authoring/courses/' + id + '/sections', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ version: 0, name: 'Stale' }),
      })).status, courseId);
      assert.equal(stale, 409);
      const publicStatus = await page.evaluate(async (id) => (await fetch('/api/v1/course/getCourseDetails', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ courseId: id }),
      })).status, courseId);
      assert.equal(publicStatus, 404);
      page.once('dialog', (dialog) => dialog.accept());
      await page.getByRole('button', { name: 'Remove draft lesson' }).click();
      await page.getByRole('button', { name: 'Remove empty section' }).waitFor();
      page.once('dialog', (dialog) => dialog.accept());
      await page.getByRole('button', { name: 'Remove empty section' }).click();
      await page.getByRole('button', { name: 'Remove empty section' }).waitFor({ state: 'hidden' });
      await page.getByRole('button', { name: 'Sign out' }).click();

      await signIn('other-teacher@example.test');
      await page.goto(draftUrl);
      await page.getByText('That item is no longer available.').waitFor();
      await page.getByRole('button', { name: 'Sign out' }).click();
      assert.deepEqual(pageErrors, []);
      assert.deepEqual(foreignRequests, []);
      console.log('Edge category and instructor draft authoring, stale version and foreign-owner denial passed');
    } finally {
      try {
        const drafts = await studioDb.collection('courses').find({ instructor, status: 'Draft' }).toArray();
        const sectionIds = drafts.flatMap((draft) => draft.courseContent ?? []);
        const sections = await studioDb.collection('sections').find({ _id: { $in: sectionIds }, localDraft: true }).toArray();
        const lessonIds = sections.flatMap((section) => section.subSection ?? []);
        await studioDb.collection('subsections').deleteMany({ _id: { $in: lessonIds }, localDraft: true });
        await studioDb.collection('sections').deleteMany({ _id: { $in: sectionIds }, localDraft: true });
        await studioDb.collection('courses').deleteMany({ instructor, status: 'Draft' });
        await studioDb.collection('categories').deleteOne({ name: categoryName });
        await studioDb.collection('browser_sessions').deleteMany({ actor: { $in: [admin, instructor] } });
        await studioDb.collection('users').deleteMany({ _id: { $in: [admin, instructor] } });
      } finally {
        await studioClient.close();
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
