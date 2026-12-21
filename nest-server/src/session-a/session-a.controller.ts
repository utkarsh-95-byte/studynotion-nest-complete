import { Body, Controller, Get, HttpCode, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { Request, Response } from 'express';
import { sessionSeconds } from '../common/config/jwt';
import { CourseAccessService, objectId } from './course-access.service';
import { sessionCookie, sessionCookieOptions, SessionService } from './session.service';

@Controller('/api/v1')
export class SessionAController {
  constructor(private readonly sessions: SessionService, private readonly access: CourseAccessService) {}

  @Get('health')
  health() {
    return { success: true, profile: 'session-a' };
  }

  @Post('auth/login')
  @HttpCode(200)
  async login(@Body() body: unknown, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    if (req.headers.authorization !== undefined) throw new UnauthorizedException();
    const { token, user } = await this.sessions.login(body);
    res.cookie(sessionCookie, token, { ...sessionCookieOptions, maxAge: sessionSeconds * 1000 });
    return { success: true, user };
  }

  @Get('auth/session')
  async session(@Req() req: Request) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    return { success: true, user: this.sessions.userView(principal.account) };
  }

  @Post('auth/logout')
  @HttpCode(200)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      await this.sessions.logout(req);
    } catch (error) {
      if (!(error instanceof UnauthorizedException)) throw error;
    }
    res.clearCookie(sessionCookie, sessionCookieOptions);
    return { success: true };
  }

  @Post('auth/changepassword')
  @HttpCode(200)
  async changePassword(@Req() req: Request, @Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    await this.sessions.changePassword(req, body);
    res.clearCookie(sessionCookie, sessionCookieOptions);
    return { success: true, message: 'Password updated successfully' };
  }

  @Get('course/getAllCourses')
  async catalogue(@Req() req: Request) {
    await this.sessions.resolve(req, true);
    return this.access.catalogue();
  }

  @Post('course/getCourseDetails')
  @HttpCode(200)
  async details(@Body('courseId') courseId: unknown, @Req() req: Request) {
    await this.sessions.resolve(req, true);
    return this.access.details(objectId(courseId));
  }

  @Post('course/getFullCourseDetails')
  @HttpCode(200)
  async fullDetails(@Body('courseId') courseId: unknown, @Req() req: Request) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    return this.access.details(objectId(courseId), principal.account);
  }
}
