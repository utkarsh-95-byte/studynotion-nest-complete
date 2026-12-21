import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from '../user/model/User';
import { signingSecret, tokenAudience, tokenIssuer } from '../common/config/jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(@InjectModel(User.name) private readonly users: Model<UserDocument>) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: signingSecret(),
      algorithms: ['HS256'],
      audience: tokenAudience,
      issuer: tokenIssuer,
    });
  }

  async validate(payload: { sub?: string; role?: string; exp?: number }) {
    if (!payload.sub || !Types.ObjectId.isValid(payload.sub) || !Number.isSafeInteger(payload.exp)) {
      throw new UnauthorizedException();
    }
    const user = await this.users.findById(payload.sub).select('email accountType active approved').lean();
    if (!user || user.active === false || user.approved === false || user.accountType !== payload.role) {
      throw new UnauthorizedException();
    }
    return { userId: String(user._id), email: user.email, role: user.accountType };
  }
}
