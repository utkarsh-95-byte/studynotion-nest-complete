import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { randomUUID } from 'node:crypto';
import { Connection, Types } from 'mongoose';
import { CommerceService, ref } from '../commerce/commerce.service';
import { Account } from '../session-a/records';
import { fields } from '../session-a/request-fields';

type Status = 'open' | 'investigating' | 'awaitingStudent' | 'escalated' | 'resolved' | 'closed';
type Issue = 'policy' | 'payment' | 'price' | 'enrollment' | 'playback' | 'progress' | 'profile' | 'refund' | 'security' | 'other';
const issues: Issue[] = ['policy', 'payment', 'price', 'enrollment', 'playback', 'progress', 'profile', 'refund', 'security', 'other'];
const transitions: Record<Status, Status[]> = {
  open: ['investigating', 'escalated'],
  investigating: ['awaitingStudent', 'escalated', 'resolved'],
  awaitingStudent: ['investigating', 'escalated'],
  escalated: ['investigating'],
  resolved: ['closed', 'investigating'],
  closed: ['investigating'],
};

export interface CaseEvent {
  seq: number;
  at: Date;
  role: 'owner' | 'operator';
  action: string;
  note?: string;
  evidence?: number;
  verification?: { source: 'simulated-refund'; order: string; version: number };
}

interface SupportCase {
  _id: string;
  owner: Types.ObjectId;
  assignee?: Types.ObjectId;
  issue: Issue;
  summary: string;
  version: number;
  status: 'draft' | Status;
  severity: 'low' | 'critical';
  updatedAt: Date;
  orderRefs: string[];
  events: CaseEvent[];
}

function note(input: unknown) {
  if (typeof input !== 'string' || !input.trim() || input.length > 1000 || /[<>\u0000-\u001f\u007f]/.test(input)) {
    throw new BadRequestException('Enter 1 to 1000 characters of plain text');
  }
  return input.trim();
}

@Injectable()
export class SupportService implements OnModuleInit {
  private readonly operatorId: Types.ObjectId | undefined;

  constructor(@InjectConnection() private readonly db: Connection, private readonly commerce: CommerceService) {
    const assigned = process.env.SESSION_B_SUPPORT_OPERATOR_ID;
    if (assigned !== undefined && !/^[0-9a-f]{24}$/.test(assigned)) {
      throw new Error('SESSION_B_SUPPORT_OPERATOR_ID must be a local account identifier');
    }
    this.operatorId = assigned === undefined ? undefined : new Types.ObjectId(assigned);
  }

  private get cases() { return this.db.collection<SupportCase>('support_cases'); }

  async onModuleInit() {
    await this.cases.createIndex({ owner: 1, updatedAt: -1 });
    await this.cases.createIndex({ assignee: 1, status: 1, updatedAt: -1 });
  }

  private scope(actor: Account, operator: boolean) {
    if (!operator) return { owner: actor._id };
    if (actor.accountType !== 'Admin' || !this.operatorId?.equals(actor._id)) throw new ForbiddenException();
    return { assignee: actor._id };
  }

  private view(record: SupportCase) {
    const { _id, issue, summary, version, status, severity, assignee, updatedAt, events } = record;
    return { _id, issue, summary, version, status, severity, queue: assignee ? 'assigned' : 'queued', updatedAt, events };
  }

  async draft(actor: Account, body: unknown) {
    const input = fields(body, 'issue', 'summary', 'orderRefs');
    const issue = issues.find((candidate) => input.issue === candidate);
    if (!issue) throw new BadRequestException('Select a support issue');
    if (!Array.isArray(input.orderRefs) || input.orderRefs.length > 5) throw new BadRequestException('Select up to five owned orders');
    const orderRefs = input.orderRefs.map(ref);
    if (new Set(orderRefs).size !== orderRefs.length) throw new BadRequestException('Duplicate order');
    for (const order of orderRefs) {
      if (!await this.commerce.evidence(actor._id, order)) throw new NotFoundException();
    }
    const draft: SupportCase = {
      _id: randomUUID(), owner: actor._id, issue, summary: note(input.summary), version: 0,
      status: 'draft', severity: issue === 'security' ? 'critical' : 'low', updatedAt: new Date(), events: [], orderRefs,
    };
    await this.cases.insertOne(draft);
    return { ...this.view(draft), orderRefs };
  }

  async consent(actor: Account, body: unknown) {
    const input = fields(body, 'draft', 'version', 'consent');
    if (input.version !== 0 || input.consent !== true) throw new BadRequestException('Confirm the exact case draft');
    const filter = { _id: ref(input.draft), owner: actor._id };
    const at = new Date();
    const record = await this.cases.findOneAndUpdate(
      { ...filter, status: 'draft', version: 0 },
      {
        $set: { status: 'open', updatedAt: at, ...(this.operatorId ? { assignee: this.operatorId } : {}) },
        $inc: { version: 1 },
        $push: { events: { seq: 1, at, role: 'owner', action: 'consent' } },
      }, { returnDocument: 'after' },
    ) ?? await this.cases.findOne({ ...filter, status: { $ne: 'draft' } });
    if (!record) throw new NotFoundException();
    return this.view(record);
  }

  async list(actor: Account, operator = false) {
    const rows = await this.cases.find({ ...this.scope(actor, operator), status: { $ne: 'draft' } },
      { projection: { events: 0 } }).sort({ updatedAt: -1, _id: -1 }).limit(20).toArray();
    return rows.map((row) => this.view(row));
  }

  private async read(actor: Account, id: string, operator: boolean) {
    const record = await this.cases.findOne({ _id: ref(id), ...this.scope(actor, operator), status: { $ne: 'draft' } });
    if (!record) throw new NotFoundException();
    return record;
  }

  async detail(actor: Account, id: string, operator = false) {
    const record = await this.read(actor, id, operator);
    const evidence = await Promise.all((record.orderRefs ?? []).map((order) => this.commerce.evidence(record.owner, order)));
    return { ...this.view(record), evidence: evidence.filter((item) => item !== null) };
  }

  async event(actor: Account, id: string, body: unknown) {
    const input = fields(body, 'version', 'action', 'note');
    if (input.action !== 'addEvidence' && input.action !== 'confirmOutcome' &&
        input.action !== 'requestClose' && input.action !== 'requestReopen') throw new BadRequestException();
    const record = await this.read(actor, id, false);
    return this.append(actor, record, input.version, false, input.action, note(input.note));
  }

  async transition(actor: Account, id: string, body: unknown) {
    const input = fields(body, 'version', 'to', 'note', 'evidence');
    const record = await this.read(actor, id, true);
    const next = transitions[record.status as Status].find((candidate) => candidate === input.to);
    if (!next) throw new ConflictException('Transition unavailable');
    let evidence: number | undefined;
    let verification: CaseEvent['verification'];
    if (next === 'resolved') {
      if (['payment', 'price', 'enrollment', 'playback', 'security'].includes(record.issue)) {
        throw new ConflictException('Case requires separately verified domain evidence');
      }
      const confirmed = record.events.findLast((event) => event.role === 'owner' && event.action === 'confirmOutcome');
      const lastChange = record.events.findLast((event) => event.role === 'operator');
      if (!confirmed || confirmed.seq !== input.evidence || (lastChange && confirmed.seq <= lastChange.seq)) {
        throw new ConflictException('Current owner confirmation is required');
      }
      evidence = confirmed.seq;
      if (record.issue === 'refund') {
        const order = record.orderRefs?.length === 1
          ? await this.commerce.evidence(record.owner, record.orderRefs[0]) : null;
        if (!order || order.state !== 'captured' || order.total <= 0 || order.refunded !== order.total) {
          throw new ConflictException('A verified full simulated refund is required');
        }
        verification = { source: 'simulated-refund', order: order.ref, version: order.version };
      }
    } else if (input.evidence !== null) throw new BadRequestException();
    return this.append(actor, record, input.version, true, next, note(input.note), next, evidence, verification);
  }

  private async append(actor: Account, record: SupportCase, expected: unknown, operator: boolean,
    action: string, message: string, status = record.status, evidence?: number, verification?: CaseEvent['verification']) {
    if (record.version !== expected || record.events.length >= 200) throw new ConflictException('Case changed or history limit reached');
    const at = new Date();
    const event: CaseEvent = {
      seq: record.version + 1, at, role: operator ? 'operator' : 'owner', action, note: message,
      ...(evidence === undefined ? {} : { evidence }),
      ...(verification ? { verification } : {}),
    };
    const updated = await this.cases.findOneAndUpdate(
      { _id: record._id, ...this.scope(actor, operator), version: record.version },
      { $set: { status, updatedAt: at }, $inc: { version: 1 }, $push: { events: event } },
      { returnDocument: 'after' },
    );
    if (!updated) throw new ConflictException('Case changed');
    return this.view(updated);
  }
}
