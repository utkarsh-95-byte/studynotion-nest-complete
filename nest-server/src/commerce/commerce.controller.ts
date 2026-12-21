import { Body, Controller, Get, Param, Post, Req, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { SessionService } from '../session-a/session.service';
import { fields } from '../session-a/request-fields';
import { CommerceService } from './commerce.service';

@Controller('/api/v1')
export class CommerceController {
  constructor(private readonly sessions: SessionService, private readonly commerce: CommerceService) {}

  private async account(req: Request) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    return principal.account;
  }

  @Get('cart')
  async cart(@Req() req: Request) {
    return this.commerce.cart(await this.account(req));
  }

  @Post('cart')
  async edit(@Req() req: Request, @Body() body: unknown) {
    return this.commerce.edit(await this.account(req), body);
  }

  @Post('commerce/quotes')
  async quote(@Req() req: Request, @Body() body: unknown) {
    return this.commerce.quote(await this.account(req), body);
  }

  @Post('commerce/orders')
  async checkout(@Req() req: Request, @Body() body: unknown) {
    return this.commerce.checkout(await this.account(req), body);
  }

  @Get('commerce/orders')
  async history(@Req() req: Request) {
    return this.commerce.history(await this.account(req));
  }

  @Get('commerce/orders/:id')
  async order(@Req() req: Request, @Param('id') id: string) {
    return this.commerce.order(await this.account(req), id);
  }

  @Post('commerce/orders/:id/simulate')
  async simulate(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.commerce.simulate(await this.account(req), id, body);
  }

  @Post('commerce/orders/:id/reconcile')
  async reconcile(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    fields(body);
    return this.commerce.reconcile(await this.account(req), id);
  }

  @Post('commerce/orders/:id/repair')
  async repair(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.commerce.repair(await this.account(req), id, body);
  }

  @Post('commerce/orders/:id/refunds')
  async refund(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.commerce.refund(await this.account(req), id, body);
  }
}
