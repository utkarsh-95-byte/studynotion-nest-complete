import { Body, Controller, Get, Param, Post, Req, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { SessionService } from '../session-a/session.service';
import { SupportService } from './support.service';

@Controller('/api/v1/support')
export class SupportController {
  constructor(private readonly sessions: SessionService, private readonly support: SupportService) {}

  private async account(req: Request) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    return principal.account;
  }

  @Post('drafts')
  async draft(@Req() req: Request, @Body() body: unknown) {
    return this.support.draft(await this.account(req), body);
  }

  @Post('cases')
  async consent(@Req() req: Request, @Body() body: unknown) {
    return this.support.consent(await this.account(req), body);
  }

  @Get('cases')
  async list(@Req() req: Request) {
    return this.support.list(await this.account(req));
  }

  @Get('cases/:id')
  async detail(@Req() req: Request, @Param('id') id: string) {
    return this.support.detail(await this.account(req), id);
  }

  @Post('cases/:id/events')
  async event(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.support.event(await this.account(req), id, body);
  }

  @Get('operator/cases')
  async assignments(@Req() req: Request) {
    return this.support.list(await this.account(req), true);
  }

  @Get('operator/cases/:id')
  async assignedCase(@Req() req: Request, @Param('id') id: string) {
    return this.support.detail(await this.account(req), id, true);
  }

  @Post('operator/cases/:id/transitions')
  async transition(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.support.transition(await this.account(req), id, body);
  }
}
