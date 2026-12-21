import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { randomUUID } from 'node:crypto';
import { ClientSession, Connection, Types } from 'mongoose';
import { objectId } from '../session-a/course-access.service';
import { Account } from '../session-a/records';
import { fields } from '../session-a/request-fields';
import { isActive } from '../session-a/session.service';

const minute = 60_000;
const refundWindow = 168 * 60 * minute;
const policy = 'synthetic-168h-v1';
const maxLines = 20;

export interface CartLine {
  ref: string;
  course: Types.ObjectId;
}

interface Cart {
  _id: Types.ObjectId;
  version: number;
  lines: CartLine[];
}

interface PricedLine extends CartLine {
  amount: number;
  title: string;
  refunded?: boolean;
}

export interface Quote {
  _id: string;
  owner: Types.ObjectId;
  lines: PricedLine[];
  total: number;
  currency: 'INR';
  policy: typeof policy;
  expiresAt: Date;
}

export interface Order extends Omit<Quote, 'expiresAt'> {
  quote: string;
  key: string;
  state: 'pending' | 'captured' | 'failed' | 'expired';
  checkoutUntil: Date;
  createdAt: Date;
  captureAt?: Date;
  payment?: string;
  version: number;
  repairs?: { key: string; line: string; at: Date }[];
  refunds: { key: string; selection: string; lines: string[]; amount: number; at: Date }[];
}

interface SimulatedPayment {
  _id: string;
  owner: Types.ObjectId;
  outcome: 'capture' | 'fail' | 'expired';
  amount: number;
  currency: 'INR';
  observedAt: Date;
}

interface Grant {
  actor: Types.ObjectId;
  course: Types.ObjectId;
  ground: string;
  reference: string;
  active: boolean;
}

export function ref(value: unknown): string {
  if (typeof value !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value)) {
    throw new BadRequestException('Expected a UUID');
  }
  return value;
}

function version(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new BadRequestException('Expected a valid version');
  }
  return value;
}

@Injectable()
export class CommerceService implements OnModuleInit {
  constructor(@InjectConnection() private readonly db: Connection) {}

  private get carts() { return this.db.collection<Cart>('commerce_carts'); }
  private get quotes() { return this.db.collection<Quote>('commerce_quotes'); }
  private get orders() { return this.db.collection<Order>('commerce_orders'); }
  private get reservations() {
    return this.db.collection<{ owner: Types.ObjectId; course: Types.ObjectId; order: string }>('commerce_reservations');
  }
  private get payments() { return this.db.collection<SimulatedPayment>('commerce_simulated_payments'); }
  private get grants() { return this.db.collection<Grant>('course_grants'); }
  private get courses() {
    return this.db.collection<{
      _id: Types.ObjectId; status: string; price: number; courseName: string;
      studentsEnroled?: Types.ObjectId[]; commerceFence?: number;
    }>('courses');
  }
  private get users() { return this.db.collection<Account & { commerceFence?: number }>('users'); }

  async onModuleInit() {
    await this.payments.createIndex({ owner: 1 });
    await this.quotes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 24 * 60 * 60 });
    await this.orders.createIndex({ owner: 1, key: 1 }, { unique: true });
    await this.orders.createIndex({ owner: 1, quote: 1 }, { unique: true });
    await this.orders.createIndex({ owner: 1, createdAt: -1 });
    await this.reservations.createIndex({ owner: 1, course: 1 }, { unique: true });
    await this.reservations.createIndex({ order: 1 });
  }

  private student(account: Account) {
    if (!isActive(account) || account.accountType !== 'Student') throw new ForbiddenException();
    return account._id;
  }

  private async write<T>(actor: Account, run: (owner: Types.ObjectId, session: ClientSession) => Promise<T>) {
    const owner = this.student(actor);
    return this.db.transaction(async (session) => {
      // Serialize the student's commands and recheck the session's account revision.
      const account = await this.users.findOneAndUpdate({
        _id: owner, accountType: 'Student', active: { $ne: false },
        ...(actor.sessionVersion === undefined ? { sessionVersion: { $exists: false } } : { sessionVersion: actor.sessionVersion }),
      }, { $inc: { commerceFence: 1 } }, { session, projection: { _id: 1, courses: 1 } });
      if (!account) throw new ForbiddenException();
      return run(owner, session);
    });
  }

  private async price(owner: Types.ObjectId, line: CartLine, session: ClientSession, fence = false): Promise<PricedLine> {
    const query = { _id: line.course, status: 'Published' };
    const course = fence
      ? await this.courses.findOneAndUpdate(query, { $inc: { commerceFence: 1 } }, { session })
      : await this.courses.findOne(query, { session });
    if (!course || typeof course.price !== 'number' || !Number.isFinite(course.price)) {
      throw new ConflictException('Course unavailable');
    }
    // The legacy catalogue stores rupees. Round-trip validation excludes fractional paise.
    const amount = Math.round(course.price * 100);
    if (!Number.isSafeInteger(amount) || amount <= 0 || amount / 100 !== course.price) {
      throw new ConflictException('Course has no supported price');
    }
    const grants = await this.grants.find({ actor: owner, course: line.course }, { session }).toArray();
    const legacy = course.studentsEnroled?.some((id) => owner.equals(id)) &&
      (await this.users.findOne({ _id: owner, courses: line.course }, { session, projection: { _id: 1 } }));
    if (grants.some((grant) => grant.active === true) ||
        (legacy && !grants.some((grant) => grant.ground === 'legacy-enrollment'))) {
      throw new ConflictException('Course already owned');
    }
    return { ...line, amount, title: course.courseName };
  }

  async cart(actor: Account) {
    const owner = this.student(actor);
    const cart = await this.carts.findOne({ _id: owner });
    return { version: cart?.version ?? 0, lines: cart?.lines ?? [] };
  }

  async edit(actor: Account, body: unknown) {
    const input = fields(body, 'version', 'courseIds');
    const expected = version(input.version);
    if (!Array.isArray(input.courseIds) || input.courseIds.length > maxLines) throw new BadRequestException();
    const ids: Types.ObjectId[] = input.courseIds.map((id) => objectId(id));
    if (new Set(ids.map(String)).size !== ids.length) throw new BadRequestException('Duplicate course');
    return this.write(actor, async (owner, session) => {
      const current = await this.carts.findOne({ _id: owner }, { session });
      if ((current?.version ?? 0) !== expected) throw new ConflictException('Cart changed');
      const lines: CartLine[] = [];
      for (const course of ids) {
        const existing = current?.lines.find((line) => course.equals(line.course));
        const line = existing ?? { ref: randomUUID(), course };
        if (!existing) await this.price(owner, line, session);
        lines.push(line);
      }
      const next = { version: expected + 1, lines };
      await this.carts.updateOne({ _id: owner }, { $set: next }, { upsert: true, session });
      return next;
    });
  }

  async quote(actor: Account, body: unknown) {
    const input = fields(body, 'version', 'entries');
    const expected = version(input.version);
    if (!Array.isArray(input.entries) || !input.entries.length || input.entries.length > maxLines) {
      throw new BadRequestException('Select cart entries');
    }
    const entries = input.entries.map(ref);
    if (new Set(entries).size !== entries.length) throw new BadRequestException('Duplicate entry');
    return this.write(actor, async (owner, session) => {
      const cart = await this.carts.findOne({ _id: owner }, { session });
      if (!cart || cart.version !== expected) throw new ConflictException('Cart changed');
      const lines: PricedLine[] = [];
      for (const entry of entries) {
        const line = cart.lines.find((item) => item.ref === entry);
        if (!line) throw new ConflictException('Cart entry changed');
        lines.push(await this.price(owner, line, session));
      }
      const total = lines.reduce((sum, line) => sum + line.amount, 0);
      if (!Number.isSafeInteger(total)) throw new ConflictException('Unsupported total');
      const quote: Quote = {
        _id: randomUUID(), owner, lines, total, currency: 'INR', policy,
        expiresAt: new Date(Date.now() + 15 * minute),
      };
      await this.quotes.insertOne(quote, { session });
      return quote;
    });
  }

  async checkout(actor: Account, body: unknown) {
    const input = fields(body, 'quote', 'key');
    const quoteId = ref(input.quote);
    const key = ref(input.key);
    return this.write(actor, async (owner, session) => {
      const prior = await this.orders.findOne({ owner, key }, { session });
      if (prior) {
        if (prior.quote !== quoteId) throw new ConflictException('Checkout key already used');
        return prior;
      }
      if (await this.orders.findOne({ owner, quote: quoteId }, { session })) {
        throw new ConflictException('Quote already used');
      }
      const now = new Date();
      const quote = await this.quotes.findOne({ _id: quoteId, owner, expiresAt: { $gt: now } }, { session });
      if (!quote) throw new NotFoundException('Quote not available');
      const cart = await this.carts.findOne({ _id: owner }, { session });
      // Acquire course fences in a stable order across concurrent buyers.
      const orderId = randomUUID();
      for (const line of [...quote.lines].sort((a, b) => String(a.course).localeCompare(String(b.course)))) {
        if (!cart?.lines.some((entry) => entry.ref === line.ref && entry.course.equals(line.course))) {
          throw new ConflictException('Cart entry changed');
        }
        if ((await this.price(owner, line, session, true)).amount !== line.amount) {
          throw new ConflictException('Price changed. Request a new quote.');
        }
        if (await this.reservations.findOne({ owner, course: line.course }, { session })) {
          throw new ConflictException('An overlapping checkout is pending');
        }
        await this.reservations.insertOne({ owner, course: line.course, order: orderId }, { session });
      }
      const order: Order = {
        _id: orderId, owner, quote: quoteId, key, lines: quote.lines, total: quote.total, currency: quote.currency,
        policy: quote.policy, state: 'pending', checkoutUntil: new Date(now.getTime() + 30 * minute),
        createdAt: now, version: 0, refunds: [],
      };
      await this.orders.insertOne(order, { session });
      return order;
    });
  }

  async history(actor: Account) {
    return this.orders.find({ owner: this.student(actor) }).sort({ createdAt: -1, _id: -1 }).limit(50).toArray();
  }

  async evidence(owner: Types.ObjectId, id: string) {
    const order = await this.orders.findOne({ _id: ref(id), owner }, {
      projection: { state: 1, version: 1, currency: 1, total: 1, refunds: 1, policy: 1, payment: 1 },
    });
    if (!order || order.policy !== policy ||
        (order.state === 'captured' && order.payment !== 'simulated:' + order._id)) return null;
    return {
      ref: order._id, source: 'simulator' as const, state: order.state, version: order.version, currency: order.currency,
      total: order.total, refunded: order.refunds.reduce((total, item) => total + item.amount, 0),
    };
  }
  async order(actor: Account, id: string, session?: ClientSession) {
    const order = await this.orders.findOne({ _id: ref(id), owner: this.student(actor) }, { session });
    if (!order) throw new NotFoundException();
    return order;
  }

  async simulate(actor: Account, id: string, body: unknown) {
    const { outcome } = fields(body, 'outcome');
    if (outcome !== 'capture' && outcome !== 'fail') throw new BadRequestException('Select a simulated outcome');
    await this.recordSimulation(actor, id, outcome);
    return this.reconcile(actor, id);
  }

  async recordSimulation(actor: Account, id: string, outcome: 'capture' | 'fail') {
    if (outcome !== 'capture' && outcome !== 'fail') throw new BadRequestException();
    return this.write(actor, async (owner, session) => {
      const order = await this.order(actor, id, session);
      const existing = await this.payments.findOne({ _id: order._id, owner }, { session });
      if (existing) {
        if (existing.outcome !== outcome && existing.outcome !== 'expired') {
          throw new ConflictException('A different simulator decision already exists');
        }
        return;
      }
      if (order.state !== 'pending') throw new ConflictException('Order already settled');
      const observedAt = new Date();
      await this.payments.insertOne({
        _id: order._id, owner, amount: order.total, currency: order.currency,
        outcome: observedAt >= order.checkoutUntil ? 'expired' : outcome, observedAt,
      }, { session });
    });
  }

  async reconcile(actor: Account, id: string) {
    return this.write(actor, async (owner, session) => {
      const order = await this.order(actor, id, session);
      if (order.state !== 'pending') return order;
      const payment = await this.payments.findOne({ _id: order._id, owner }, { session });
      if (!payment) {
        if (new Date() < order.checkoutUntil) return order;
        // This simulator cannot settle after expiry and has no outbound dispatch.
        return this.finish(order, 'expired', session);
      }
      if (payment.amount !== order.total || payment.currency !== order.currency ||
          payment.observedAt < order.createdAt ||
          ((payment.observedAt >= order.checkoutUntil) !== (payment.outcome === 'expired'))) {
        throw new ConflictException('Simulator decision requires review');
      }
      if (payment.outcome === 'expired') order.state = 'expired';
      else if (payment.outcome === 'fail') order.state = 'failed';
      else if (payment.outcome === 'capture') {
        order.state = 'captured';
        order.captureAt = payment.observedAt;
        order.payment = 'simulated:' + order._id;
        for (const line of order.lines) {
          const identity = { actor: owner, course: line.course, ground: 'synthetic-purchase', reference: order._id };
          await this.grants.updateOne(identity, { $set: { active: true } }, { upsert: true, session });
          await this.db.collection('courseprogresses').updateOne(
            { userId: owner, courseID: line.course }, { $setOnInsert: { completedVideos: [] } }, { upsert: true, session },
          );
        }
        const refs = order.lines.map((line) => line.ref);
        await this.carts.updateOne({ _id: owner, 'lines.ref': { $in: refs } },
          { $pull: { lines: { ref: { $in: refs } } }, $inc: { version: 1 } }, { session });
      }
      else {
        throw new ConflictException('Simulator decision requires review');
      }
      return this.finish(order, order.state, session);
    });
  }

  private async finish(order: Order, state: Order['state'], session: ClientSession) {
    order.state = state;
    await this.reservations.deleteMany({ owner: order.owner, order: order._id }, { session });
    order.version++;
    await this.orders.replaceOne({ _id: order._id, owner: order.owner }, order, { session });
    return order;
  }

  async repair(actor: Account, id: string, body: unknown) {
    const input = fields(body, 'version', 'line', 'key');
    const selected = ref(input.line);
    const key = ref(input.key);
    const expected = version(input.version);
    return this.write(actor, async (owner, session) => {
      const order = await this.order(actor, id, session);
      const prior = order.repairs?.find((repair) => repair.key === key);
      if (prior) {
        if (prior.line !== selected) throw new ConflictException('Repair key already used');
        return order;
      }
      const line = order.lines.find((entry) => entry.ref === selected && !entry.refunded);
      const payment = await this.payments.findOne({ _id: order._id, owner }, { session });
      if (!line || order.version !== expected || order.state !== 'captured' || order.payment !== 'simulated:' + order._id ||
          payment?.outcome !== 'capture' || payment.amount !== order.total || payment.currency !== order.currency ||
          payment.observedAt.getTime() !== order.captureAt?.getTime()) {
        throw new ConflictException('Repair requires a current, verified paid line');
      }
      const course = await this.courses.findOneAndUpdate({ _id: line.course, status: 'Published' },
        { $inc: { commerceFence: 1 } }, { session });
      if (!course) throw new ConflictException('Course unavailable');
      const grounds = await this.grants.find({ actor: owner, course: line.course }, { session }).toArray();
      const legacy = course.studentsEnroled?.some((actorId) => owner.equals(actorId)) &&
        await this.users.findOne({ _id: owner, courses: line.course }, { session, projection: { _id: 1 } });
      if (grounds.some((grant) => grant.active || (grant.ground === 'synthetic-purchase' && grant.reference === order._id)) ||
          (legacy && !grounds.some((grant) => grant.ground === 'legacy-enrollment'))) {
        throw new ConflictException('No missing purchase grant can be safely repaired');
      }
      await this.grants.insertOne({
        actor: owner, course: line.course, ground: 'synthetic-purchase', reference: order._id, active: true,
      }, { session });
      await this.db.collection('courseprogresses').updateOne(
        { userId: owner, courseID: line.course }, { $setOnInsert: { completedVideos: [] } }, { upsert: true, session },
      );
      order.repairs = [...(order.repairs ?? []), { key, line: selected, at: new Date() }];
      order.version++;
      await this.orders.replaceOne({ _id: order._id, owner }, order, { session });
      return order;
    });
  }

  async refund(actor: Account, id: string, body: unknown) {
    const input = fields(body, 'version', 'selection', 'key');
    const selection = input.selection === 'all' ? 'all' : ref(input.selection);
    const key = ref(input.key);
    const expected = version(input.version);
    return this.write(actor, async (owner, session) => {
      const order = await this.order(actor, id, session);
      const prior = order.refunds.find((refund) => refund.key === key);
      if (prior) {
        if (prior.selection !== selection) throw new ConflictException('Refund key already used');
        return order;
      }
      const now = new Date();
      const payment = await this.payments.findOne({ _id: order._id, owner }, { session });
      const age = order.captureAt ? now.getTime() - order.captureAt.getTime() : Infinity;
      const lines = order.lines.filter((line) => !line.refunded && (selection === 'all' || line.ref === selection));
      if (order.version !== expected || order.state !== 'captured' || order.policy !== policy ||
          payment?.outcome !== 'capture' || payment.amount !== order.total || payment.currency !== order.currency ||
          payment.observedAt.getTime() !== order.captureAt?.getTime() ||
          age < 0 || age > refundWindow || !lines.length) throw new ConflictException('Refund unavailable');
      for (const line of lines) {
        const result = await this.grants.updateOne({
          actor: owner, course: line.course, ground: 'synthetic-purchase', reference: order._id, active: true,
        }, { $set: { active: false } }, { session });
        if (result.modifiedCount !== 1) throw new ConflictException('Purchase access requires review');
        line.refunded = true;
      }
      order.refunds.push({
        key, selection, lines: lines.map((line) => line.ref), amount: lines.reduce((sum, line) => sum + line.amount, 0), at: now,
      });
      order.version++;
      await this.orders.replaceOne({ _id: order._id, owner }, order, { session });
      return order;
    });
  }
}
