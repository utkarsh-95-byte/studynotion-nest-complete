import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthoringController } from '../authoring/authoring.controller';
import { AuthoringService } from '../authoring/authoring.service';
import { signingSecret, tokenAudience, tokenIssuer } from '../common/config/jwt';
import { CommerceController } from '../commerce/commerce.controller';
import { CommerceService } from '../commerce/commerce.service';
import { SupportController } from '../support/support.controller';
import { SupportService } from '../support/support.service';
import { localMongoUri } from './config';
import { CourseAccessService } from './course-access.service';
import { PrivateMediaController } from './private-media.controller';
import { SessionAController } from './session-a.controller';
import { SessionService } from './session.service';

@Module({})
export class SessionAModule {
  static configure() {
    return {
      module: SessionAModule,
      imports: [
        MongooseModule.forRoot(localMongoUri(), {
          serverSelectionTimeoutMS: 15000, retryAttempts: 1, autoIndex: false, maxPoolSize: 8,
        }),
        JwtModule.register({
          secret: signingSecret(),
          signOptions: { audience: tokenAudience, issuer: tokenIssuer, algorithm: 'HS256' },
          verifyOptions: { audience: tokenAudience, issuer: tokenIssuer, algorithms: ['HS256'] },
        }),
      ],
      controllers: [SessionAController, PrivateMediaController, CommerceController, SupportController, AuthoringController],
      providers: [SessionService, CourseAccessService, CommerceService, SupportService, AuthoringService],
    };
  }
}
