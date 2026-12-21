import { Body, Controller, Get, Param, Post, Req, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { objectId } from '../session-a/course-access.service';
import { SessionService } from '../session-a/session.service';
import { AuthoringService } from './authoring.service';

@Controller('/api/v1/authoring')
export class AuthoringController {
  constructor(private readonly sessions: SessionService, private readonly authoring: AuthoringService) {}

  private async account(req: Request) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    return principal.account;
  }

  @Get('categories')
  async categories(@Req() req: Request) {
    await this.account(req);
    return this.authoring.listCategories();
  }

  @Post('categories')
  async createCategory(@Req() req: Request, @Body() body: unknown) {
    return this.authoring.createCategory(await this.account(req), body);
  }

  @Get('courses')
  async courses(@Req() req: Request) {
    return this.authoring.list(await this.account(req));
  }

  @Get('courses/:id')
  async detail(@Req() req: Request, @Param('id') id: string) {
    return this.authoring.detail(await this.account(req), objectId(id, true));
  }

  @Post('courses')
  async create(@Req() req: Request, @Body() body: unknown) {
    return this.authoring.create(await this.account(req), body);
  }

  @Post('courses/:id')
  async edit(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.authoring.editMetadata(await this.account(req), objectId(id, true), body);
  }

  @Post('courses/:id/sections')
  async addSection(@Req() req: Request, @Param('id') id: string, @Body() body: unknown) {
    return this.authoring.addSection(await this.account(req), objectId(id, true), body);
  }

  @Post('courses/:id/sections/:section')
  async editSection(@Req() req: Request, @Param('id') id: string, @Param('section') section: string, @Body() body: unknown) {
    return this.authoring.editSection(await this.account(req), objectId(id, true), objectId(section, true), body);
  }

  @Post('courses/:id/sections/:section/remove')
  async removeSection(@Req() req: Request, @Param('id') id: string, @Param('section') section: string, @Body() body: unknown) {
    return this.authoring.removeSection(await this.account(req), objectId(id, true), objectId(section, true), body);
  }

  @Post('courses/:id/sections/:section/lessons')
  async addLesson(@Req() req: Request, @Param('id') id: string, @Param('section') section: string, @Body() body: unknown) {
    return this.authoring.saveLesson(await this.account(req), objectId(id, true), objectId(section, true), body);
  }

  @Post('courses/:id/sections/:section/lessons/:lesson')
  async editLesson(@Req() req: Request, @Param('id') id: string, @Param('section') section: string,
    @Param('lesson') lesson: string, @Body() body: unknown) {
    return this.authoring.saveLesson(await this.account(req), objectId(id, true), objectId(section, true), body, objectId(lesson, true));
  }

  @Post('courses/:id/sections/:section/lessons/:lesson/remove')
  async removeLesson(@Req() req: Request, @Param('id') id: string, @Param('section') section: string,
    @Param('lesson') lesson: string, @Body() body: unknown) {
    return this.authoring.removeLesson(await this.account(req), objectId(id, true), objectId(section, true), objectId(lesson, true), body);
  }
}
