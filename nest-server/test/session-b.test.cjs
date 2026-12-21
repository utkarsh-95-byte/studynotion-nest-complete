const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const { createHmac, randomUUID } = require('node:crypto');
const { test } = require('node:test');
const { promisify } = require('node:util');
const { createConnection, Types } = require('mongoose');
const { connection } = require('./session-a-fixtures.cjs');
const { CommerceService } = require('../dist/commerce/commerce.service.js');
const { CourseAccessService } = require('../dist/session-a/course-access.service.js');
const { SupportService } = require('../dist/support/support.service.js');

const status = (expected) => (error) => error.getStatus?.() === expected;
const execute = promisify(execFile);

test('synthetic Session B transactions and support authorization on the lab replica set', async (t) => {
  const fixtureConnection = connection('test');
  const db = await createConnection(process.env.SESSION_A_MONGO_URI, { serverSelectionTimeoutMS: 5000 }).asPromise();
  await fixtureConnection.close();

  const actor = { _id: new Types.ObjectId(), accountType: 'Student', firstName: 'Student' };
  const other = { _id: new Types.ObjectId(), accountType: 'Student', firstName: 'Other' };
  const operator = { _id: new Types.ObjectId(), accountType: 'Admin', approved: true };
  process.env.SESSION_B_SUPPORT_OPERATOR_ID = String(operator._id);
  const courses = [new Types.ObjectId(), new Types.ObjectId()];
  const owners = { $in: [actor._id, other._id] };
  const commerce = new CommerceService(db);
  const access = new CourseAccessService(db);
  const support = new SupportService(db, commerce);
  t.after(async () => {
    try {
      for (const name of ['commerce_quotes', 'commerce_simulated_payments', 'commerce_orders', 'commerce_reservations', 'support_cases']) {
        await db.collection(name).deleteMany({ owner: owners });
      }
      await db.collection('commerce_carts').deleteMany({ _id: owners });
      await db.collection('courseprogresses').deleteMany({ userId: owners });
      await db.collection('course_grants').deleteMany({ actor: owners });
      await db.collection('courses').deleteMany({ _id: { $in: courses } });
      await db.collection('users').deleteMany({ _id: owners });
    } finally {
      await db.close();
    }
  });
  await commerce.onModuleInit();
  await access.onModuleInit();
  await support.onModuleInit();
  await db.collection('users').insertMany([actor, other]);
  await db.collection('courses').insertMany(courses.map((_id, index) => ({
    _id, instructor: operator._id, status: 'Published', courseName: 'Synthetic course',
    courseDescription: 'Test', price: index ? 300.23 : 700,
  })));

  async function quote() {
    const cart = await commerce.cart(actor);
    return commerce.quote(actor, { version: cart.version, entries: cart.lines.map((line) => line.ref) });
  }

  await t.test('server prices, stale cart, changed offer and rollback', async () => {
    await assert.rejects(commerce.edit(actor, { version: 0, courseIds: courses.map(String), price: 1 }), status(400));
    await commerce.edit(actor, { version: 0, courseIds: courses.map(String) });
    await assert.rejects(commerce.edit(actor, { version: 0, courseIds: [] }), status(409));
    const offer = await quote();
    assert.equal(offer.total, 100023);
    await db.collection('courses').updateOne({ _id: courses[1] }, { $set: { price: 333 } });
    await assert.rejects(commerce.checkout(actor, { quote: offer._id, key: randomUUID() }), status(409));
    assert.equal(await db.collection('commerce_reservations').countDocuments({ owner: actor._id }), 0);
    assert.deepEqual(await commerce.history(actor), []);
    const expiredQuote = await quote();
    await db.collection('commerce_quotes').updateOne({ _id: expiredQuote._id }, { $set: { expiresAt: new Date(Date.now() - 1_000) } });
    await assert.rejects(commerce.checkout(actor, { quote: expiredQuote._id, key: randomUUID() }), status(404));
  });

  let order;
  await t.test('only one concurrent checkout wins and retry returns the existing order', async () => {
    const offers = [await quote(), await quote()];
    const commands = offers.map((offer) => ({ quote: offer._id, key: randomUUID() }));
    const attempts = await Promise.allSettled(commands.map((command) => commerce.checkout(actor, command)));
    const winner = attempts.findIndex((attempt) => attempt.status === 'fulfilled');
    assert.notEqual(winner, -1);
    assert.equal(attempts[1 - winner].status, 'rejected');
    assert.equal(attempts[1 - winner].reason.getStatus(), 409);
    order = attempts[winner].value;
    const reopened = new CommerceService(db);
    assert.equal((await reopened.checkout(actor, commands[winner]))._id, order._id);
    await assert.rejects(reopened.order(other, order._id), status(404));
    await assert.rejects(reopened.simulate(other, order._id, { outcome: 'capture' }), status(404));
    await assert.rejects(reopened.cart(operator), status(403));
    assert.equal((await commerce.simulate(actor, order._id, { outcome: 'fail' })).state, 'failed');
    await assert.rejects(commerce.simulate(actor, order._id, { outcome: 'capture' }), status(409));
    await assert.rejects(access.details(courses[0], actor), status(404));

    const expiringOffer = await quote();
    const expiring = await commerce.checkout(actor, { quote: expiringOffer._id, key: randomUUID() });
    await db.collection('commerce_orders').updateOne({ _id: expiring._id }, { $set: { checkoutUntil: new Date(Date.now() - 1_000) } });
    assert.equal((await commerce.reconcile(actor, expiring._id)).state, 'expired');
    assert.equal(await db.collection('commerce_reservations').countDocuments({ owner: actor._id }), 0);
  });

  await t.test('capture replay, transaction abort, exact refunds, and independent access', async () => {
    const offer = await quote();
    const pending = await commerce.checkout(actor, { quote: offer._id, key: randomUUID() });
    await execute(process.execPath, ['-e', `
      const { createConnection, Types } = require('mongoose');
      const { localMongoUri } = require('../dist/session-a/config');
      const { CommerceService } = require('../dist/commerce/commerce.service');
      (async () => {
        const uri = localMongoUri();
        if (!uri.startsWith('mongodb://studynotion_test:')) throw new Error('Test database required');
        const db = await createConnection(uri).asPromise();
        try {
          const actor = { _id: new Types.ObjectId(process.argv[1]), accountType: 'Student' };
          await new CommerceService(db).recordSimulation(actor, process.argv[2], 'capture');
        } finally {
          await db.close();
        }
      })().catch((error) => { console.error(error.name); process.exitCode = 1; });
    `, String(actor._id), pending._id], { cwd: __dirname, timeout: 45000 });
    assert.equal((await commerce.order(actor, pending._id)).state, 'pending');
    await assert.rejects(access.details(courses[0], actor), status(404));
    const captures = await Promise.all([commerce, new CommerceService(db)].map(
      (service) => service.reconcile(actor, pending._id),
    ));
    assert.equal(captures[0].payment, captures[1].payment);
    order = captures[0];
    assert.equal(order.version, 1);
    assert.equal(await db.collection('courseprogresses').countDocuments({ userId: actor._id }), 2);
    assert.equal(await db.collection('course_grants').countDocuments({ actor: actor._id, active: true }), 2);
    assert.deepEqual((await commerce.cart(actor)).lines, []);
    await access.details(courses[0], actor);
    await db.collection('course_grants').deleteOne({
      actor: actor._id, course: courses[0], ground: 'synthetic-purchase', reference: order._id,
    });
    await assert.rejects(access.details(courses[0], actor), status(404));
    const repair = { version: order.version, line: order.lines[0].ref, key: randomUUID() };
    await assert.rejects(commerce.repair(other, order._id, repair), status(404));
    const repaired = await commerce.repair(actor, order._id, repair);
    assert.equal(repaired.repairs.length, 1);
    assert.equal((await commerce.repair(actor, order._id, repair)).version, repaired.version);
    await access.details(courses[0], actor);

    const second = { actor: actor._id, course: courses[1], ground: 'synthetic-purchase', reference: order._id };
    await db.collection('course_grants').updateOne(second, { $set: { active: false } });
    await assert.rejects(commerce.refund(actor, order._id, { version: 2, selection: 'all', key: randomUUID() }), status(409));
    await access.details(courses[0], actor);
    assert.equal((await commerce.order(actor, order._id)).refunds.length, 0);
    await db.collection('course_grants').updateOne(second, { $set: { active: true } });

    await db.collection('course_grants').insertOne({
      actor: actor._id, course: courses[1], ground: 'manual', reference: 'test', active: true,
    });
    const command = { version: 2, selection: order.lines[0].ref, key: randomUUID() };
    const outOfWindow = new Date(Date.now() - 168 * 60 * 60 * 1000 - 60_000);
    await db.collection('commerce_orders').updateOne({ _id: order._id }, { $set: { captureAt: outOfWindow } });
    await db.collection('commerce_simulated_payments').updateOne({ _id: order._id }, { $set: { observedAt: outOfWindow } });
    await assert.rejects(commerce.refund(actor, order._id, command), status(409));
    await db.collection('commerce_orders').updateOne({ _id: order._id }, { $set: { captureAt: order.captureAt } });
    await db.collection('commerce_simulated_payments').updateOne({ _id: order._id }, { $set: { observedAt: order.captureAt } });
    const refundCommands = [command, { ...command, key: randomUUID() }];
    const refundAttempts = await Promise.allSettled(refundCommands.map((candidate) => commerce.refund(actor, order._id, candidate)));
    const successfulRefund = refundAttempts.findIndex((attempt) => attempt.status === 'fulfilled');
    assert.notEqual(successfulRefund, -1);
    assert.equal(refundAttempts[successfulRefund].value.refunds[0].amount, 70000);
    assert.equal(refundAttempts[1 - successfulRefund].status, 'rejected');
    assert.equal(refundAttempts[1 - successfulRefund].reason.getStatus(), 409);
    assert.equal((await commerce.refund(actor, order._id, refundCommands[successfulRefund])).refunds.length, 1);
    await assert.rejects(access.details(courses[0], actor), status(404));
    const balance = await commerce.refund(actor, order._id, { version: 3, selection: 'all', key: randomUUID() });
    assert.equal(balance.refunds[1].amount, 33300);
    assert.deepEqual((await access.enrollments(actor)).data.map((course) => String(course._id)), [String(courses[1])]);
    await access.details(courses[1], actor);
    assert.equal(await db.collection('courseprogresses').countDocuments({ userId: actor._id }), 2);
  });

  await t.test('support consent, ownership, operator assignment and verified resolution basis', async () => {
    const draft = await support.draft(actor, { issue: 'profile', summary: 'Synthetic display issue', orderRefs: [order._id] });
    await assert.rejects(support.consent(other, { draft: draft._id, version: 0, consent: true }), status(404));
    await assert.rejects(support.consent(actor, { draft: draft._id, version: 0, consent: false }), status(400));
    const open = await support.consent(actor, { draft: draft._id, version: 0, consent: true });
    assert.equal((await support.consent(actor, { draft: draft._id, version: 0, consent: true })).version, 1);
    await assert.rejects(support.detail(other, open._id), status(404));
    await assert.rejects(support.detail(other, open._id, true), status(403));
    const investigating = await support.transition(operator, open._id, {
      version: 1, to: 'investigating', note: 'Investigating', evidence: null,
    });
    await assert.rejects(support.transition(operator, open._id, {
      version: investigating.version, to: 'resolved', note: 'Unconfirmed', evidence: 1,
    }), status(409));
    const confirmed = await support.event(actor, open._id, {
      version: investigating.version, action: 'confirmOutcome', note: 'Confirmed correct',
    });
    const resolved = await support.transition(operator, open._id, {
      version: confirmed.version, to: 'resolved', note: 'Student confirmed', evidence: confirmed.version,
    });
    assert.equal(resolved.status, 'resolved');
    const detail = await support.detail(operator, open._id, true);
    assert.equal(detail.evidence[0].ref, order._id);
    await assert.rejects(support.draft(other, { issue: 'refund', summary: 'Foreign order', orderRefs: [order._id] }), status(404));
    assert.deepEqual(resolved.events.map((event) => event.seq), [1, 2, 3, 4]);

    const refund = await support.draft(actor, { issue: 'refund', summary: 'Confirm simulated refund', orderRefs: [order._id] });
    await support.consent(actor, { draft: refund._id, version: 0, consent: true });
    await support.transition(operator, refund._id, {
      version: 1, to: 'investigating', note: 'Checking synthetic settlement', evidence: null,
    });
    await support.event(actor, refund._id, { version: 2, action: 'confirmOutcome', note: 'Confirmed in order history' });
    const verified = await support.transition(operator, refund._id, {
      version: 3, to: 'resolved', note: 'Matched full simulated refund', evidence: 3,
    });
    assert.deepEqual(verified.events.at(-1).verification, {
      source: 'simulated-refund', order: order._id, version: 4,
    });
  });
});

test('Razorpay verification contracts reject changed bindings and modified raw bytes', () => {
  const { verifyCheckoutSignature, verifyWebhookSignature } = require('../dist/commerce/razorpay-signatures.js');
  const testKey = randomUUID();
  const sign = (data) => createHmac('sha256', testKey).update(data).digest('hex');
  const signature = sign('order_simulated|pay_example');
  assert(verifyCheckoutSignature(testKey, 'order_simulated', 'pay_example', signature));
  assert(!verifyCheckoutSignature(testKey, 'order_different', 'pay_example', signature));
  assert(!verifyCheckoutSignature(testKey, 'order_simulated', 'pay_example', signature.slice(1)));
  const body = Buffer.from('{"event":"payment.captured"}');
  assert(verifyWebhookSignature(testKey, body, sign(body)));
  assert(!verifyWebhookSignature(testKey, Buffer.concat([body, Buffer.from(' ')]), sign(body)));
  assert(!verifyWebhookSignature('', body, sign(body)));
});
