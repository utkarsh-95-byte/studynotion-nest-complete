import { BadRequestException, Injectable, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectConnection } from '@nestjs/mongoose';
import { compare, hash } from 'bcrypt';
import { randomUUID } from 'node:crypto';
import { Connection, Types } from 'mongoose';
import { Request } from 'express';
import { sessionSeconds } from '../common/config/jwt';
import { Account, Session } from './records';

export const sessionCookie = '__Host-studynotion';
export const sessionCookieOptions = { secure: true, httpOnly: true, sameSite: 'strict', path: '/' } as const;

interface Claims {
  sub: string;
  jti: string;
  exp: number;
}

export function isActive(account: Account | null): account is Account {
  return !!account && account.active !== false &&
    (account.accountType === 'Student' ||
      (['Admin', 'Instructor'].includes(account.accountType) && account.approved === true));
}

@Injectable()
export class SessionService implements OnModuleInit {
  constructor(@InjectConnection() private readonly connection: Connection, private readonly jwt: JwtService) {}

  private get users() { return this.connection.collection<Account>('users'); }
  private get sessions() { return this.connection.collection<Session>('browser_sessions'); }

  async onModuleInit() {
    await this.sessions.createIndex({ id: 1 }, { unique: true });
    await this.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  }

  userView(account: Account) {
    const { _id, firstName, lastName, email, accountType } = account;
    return { _id, firstName, lastName, email, accountType };
  }

  async login(body: unknown) {
    const { email, password } = (body ?? {}) as Record<string, unknown>;
    if (typeof email !== 'string' || email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== 'string' || !password || Buffer.byteLength(password) > 72) {
      throw new BadRequestException('Enter a valid email address and password');
    }
    const candidates = await this.users.find({ email: email.trim() }, { collation: { locale: 'en', strength: 2 } }).limit(2).toArray();
    const account = candidates.length === 1 ? candidates[0] : null;
    if (!isActive(account) || typeof account.password !== 'string' || !await compare(password, account.password)) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const id = randomUUID();
    const expiresAt = new Date((Math.floor(Date.now() / 1000) + sessionSeconds) * 1000);
    const token = await this.jwt.signAsync({ sub: String(account._id), jti: id, exp: expiresAt.getTime() / 1000 });
    await this.sessions.insertOne({
      id, actor: account._id, role: account.accountType, version: account.sessionVersion ?? 0, expiresAt,
    });
    return { token, user: this.userView(account) };
  }

  async resolve(req: Request, optional = false) {
    const cookies = (req.headers.cookie ?? '').split(';').map((cookie) => cookie.trim())
      .filter((cookie) => cookie.startsWith(sessionCookie + '='));
    if (req.headers.authorization !== undefined || cookies.length > 1) throw new UnauthorizedException();
    if (!cookies.length && optional) return null;
    const token = cookies[0]?.slice(sessionCookie.length + 1) ?? '';
    let claims: Claims;
    try {
      claims = await this.jwt.verifyAsync<Claims>(token);
    } catch {
      throw new UnauthorizedException();
    }
    if (typeof claims.sub !== 'string' || !/^[a-f\d]{24}$/.test(claims.sub) ||
        typeof claims.jti !== 'string' || !Number.isSafeInteger(claims.exp)) throw new UnauthorizedException();
    const actor = new Types.ObjectId(claims.sub);
    const session = await this.sessions.findOne({ id: claims.jti, actor, expiresAt: { $gt: new Date() } });
    if (!session) throw new UnauthorizedException();
    const account = await this.users.findOne({ _id: actor }, { projection: { password: 0, token: 0 } });
    if (!isActive(account) || session.role !== account.accountType || session.version !== (account.sessionVersion ?? 0)) {
      await this.sessions.deleteOne({ id: session.id, actor });
      throw new UnauthorizedException();
    }
    return { account, id: session.id };
  }

  async logout(req: Request) {
    const session = await this.resolve(req, true);
    if (session) await this.sessions.deleteOne({ id: session.id, actor: session.account._id });
  }


  async updateProfile(req: Request, body: unknown) {
    const principal = await this.resolve(req);
    if (!principal) throw new UnauthorizedException();
    if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length !== 2) {
      throw new BadRequestException('Enter first and last name');
    }
    const { firstName, lastName } = body as Record<string, unknown>;
    if (typeof firstName !== 'string' || typeof lastName !== 'string' || !firstName.trim() ||
        firstName.length > 80 || lastName.length > 80 || /[<>\u0000-\u001f\u007f]/.test(firstName + lastName)) {
      throw new BadRequestException('Enter valid profile names');
    }
    const account = principal.account;
    const updated = await this.users.findOneAndUpdate({
      _id: account._id, accountType: account.accountType, active: { $ne: false },
      ...(account.accountType === 'Student' ? {} : { approved: true }),
      ...(account.sessionVersion === undefined ? { sessionVersion: { $exists: false } } : { sessionVersion: account.sessionVersion }),
    }, { $set: { firstName: firstName.trim(), lastName: lastName.trim() } }, { returnDocument: 'after' });
    if (!updated) throw new UnauthorizedException();
    return this.userView(updated);
  }
  async changePassword(req: Request, body: unknown) {
    const session = await this.resolve(req);
    if (!session) throw new UnauthorizedException();
    const { oldPassword, newPassword } = (body ?? {}) as Record<string, unknown>;
    if (typeof oldPassword !== 'string' || !oldPassword || Buffer.byteLength(oldPassword) > 72 ||
        typeof newPassword !== 'string' || newPassword.length < 8 || Buffer.byteLength(newPassword) > 72) {
      throw new BadRequestException('Enter a current password and a new password of at least eight characters');
    }
    const account = await this.users.findOne({ _id: session.account._id });
    if (!isActive(account) || (account.sessionVersion ?? 0) !== (session.account.sessionVersion ?? 0) ||
        !await compare(oldPassword, account.password)) throw new UnauthorizedException();
    const result = await this.users.updateOne(
      { _id: account._id, password: account.password, accountType: account.accountType, active: { $ne: false } },
      { $set: { password: await hash(newPassword, 10) }, $inc: { sessionVersion: 1 }, $unset: { token: '', resetPasswordExpires: '' } },
    );
    if (!result.modifiedCount) throw new UnauthorizedException();
  }
}
