const assert = require('node:assert/strict');
const { createHash, X509Certificate } = require('node:crypto');
const { readFileSync } = require('node:fs');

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
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
