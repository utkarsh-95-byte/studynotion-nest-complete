import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { ClientSession, Connection, Types } from 'mongoose';
import { objectId } from '../session-a/course-access.service';
import { Account } from '../session-a/records';
import { fields } from '../session-a/request-fields';

interface CategoryRecord {
  _id: Types.ObjectId;
  name: string;
  description?: string;
  courses: Types.ObjectId[];
  localNameKey?: string;
}

interface DraftCourse {
  _id: Types.ObjectId;
  instructor: Types.ObjectId;
  courseName: string;
  courseDescription: string;
  status: 'Draft' | 'Published';
  courseContent?: Types.ObjectId[];
  category?: Types.ObjectId;
  price: number;
  authoringVersion?: number;
  createdAt: Date;
  instructions?: string[];
  tag?: string[];
  studentsEnroled?: Types.ObjectId[];
  ratingAndReviews?: Types.ObjectId[];
}

interface Section {
  _id: Types.ObjectId;
  sectionName: string;
  subSection?: Types.ObjectId[];
  localDraft?: true;
}

interface Lesson {
  _id: Types.ObjectId;
  title: string;
  description: string;
  timeDuration: string;
  localDraft?: true;
  videoUrl?: string;
  mediaRevision?: number;
}

export interface LessonDraftView {
  _id: Types.ObjectId;
  title: string;
  description: string;
  timeDuration: string;
  removable: boolean;
}

export interface SectionDraftView {
  _id: Types.ObjectId;
  sectionName: string;
  lessons: LessonDraftView[];
  removable: boolean;
}

function text(value: unknown, limit: number) {
  if (typeof value !== 'string' || !value.trim() || value.length > limit ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f<>]/.test(value)) throw new BadRequestException('Invalid text');
  return value.trim();
}

function draftMetadata(input: Record<string, unknown>) {
  const { priceMinor } = input;
  if (typeof priceMinor !== 'number' || !Number.isSafeInteger(priceMinor) || priceMinor < 0 ||
      Math.round((priceMinor / 100) * 100) !== priceMinor) throw new BadRequestException('Invalid price in paise');
  return {
    courseName: text(input.name, 120), courseDescription: text(input.description, 4000),
    price: priceMinor / 100, category: objectId(input.category),
  };
}

@Injectable()
export class AuthoringService implements OnModuleInit {
  constructor(@InjectConnection() private readonly db: Connection) {}

  private get categories() { return this.db.collection<CategoryRecord>('categories'); }
  private get courses() { return this.db.collection<DraftCourse>('courses'); }
  private get sections() { return this.db.collection<Section>('sections'); }
  private get lessons() { return this.db.collection<Lesson>('subsections'); }

  async onModuleInit() {
    await this.categories.createIndex({ localNameKey: 1 }, {
      unique: true, partialFilterExpression: { localNameKey: { $type: 'string' } },
    });
    await this.courses.createIndex({ instructor: 1, _id: -1 });
  }

  private async writer(account: Account, role: 'Instructor' | 'Admin', session: ClientSession) {
    if (account.accountType !== role) throw new ForbiddenException();
    const users = this.db.collection<Account & { commerceFence?: number }>('users');
    const result = await users.updateOne({
      _id: account._id, accountType: role, active: { $ne: false }, approved: true,
      ...(account.sessionVersion === undefined ? { sessionVersion: { $exists: false } } : { sessionVersion: account.sessionVersion }),
    }, { $inc: { commerceFence: 1 } }, { session });
    if (!result.matchedCount) throw new ForbiddenException();
  }

  async listCategories() {
    const rows = await this.categories.find({}, { projection: { name: 1, description: 1 } })
      .sort({ name: 1, _id: 1 }).limit(100).toArray();
    return rows.map(({ _id, name, description }) => ({ _id, name, description }));
  }

  async createCategory(account: Account, body: unknown) {
    const input = fields(body, 'name', 'description');
    const name = text(input.name, 120);
    const description = text(input.description, 1000);
    const localNameKey = name.normalize('NFKC').toLowerCase();
    try {
      return await this.db.transaction(async (session) => {
        await this.writer(account, 'Admin', session);
        if (await this.categories.findOne({ $or: [{ name }, { localNameKey }] }, {
          session, collation: { locale: 'en', strength: 2 }, projection: { _id: 1 },
        })) throw new ConflictException('Category already exists');
        const _id = new Types.ObjectId();
        await this.categories.insertOne({ _id, name, description, localNameKey, courses: [] }, { session });
        return { _id, name, description };
      });
    } catch (error) {
      if ((error as { code?: number }).code === 11000) throw new ConflictException('Category already exists');
      throw error;
    }
  }

  private view(course: DraftCourse) {
    const { _id, courseName, courseDescription, status, category, price } = course;
    const priceMinor = Math.round(price * 100);
    return {
      _id, courseName, courseDescription, status, category,
      priceMinor: Number.isSafeInteger(priceMinor) && priceMinor >= 0 && priceMinor / 100 === price ? priceMinor : null,
      version: course.authoringVersion ?? 0,
    };
  }

  async list(account: Account) {
    if (account.accountType !== 'Instructor') throw new ForbiddenException();
    const rows = await this.courses.find({ instructor: account._id, status: { $in: ['Draft', 'Published'] } },
      { projection: { courseName: 1, courseDescription: 1, status: 1, category: 1, price: 1, authoringVersion: 1 } })
      .sort({ _id: -1 }).limit(50).toArray();
    return rows.map((course) => this.view(course));
  }

  private async categoryExists(id: Types.ObjectId, session: ClientSession) {
    if (!await this.categories.findOne({ _id: id }, { session, projection: { _id: 1 } })) {
      throw new NotFoundException('Category unavailable');
    }
  }

  async create(account: Account, body: unknown) {
    const metadata = draftMetadata(fields(body, 'name', 'description', 'category', 'priceMinor'));
    return this.db.transaction(async (session) => {
      await this.writer(account, 'Instructor', session);
      await this.categoryExists(metadata.category, session);
      const course: DraftCourse = {
        _id: new Types.ObjectId(), instructor: account._id, status: 'Draft', ...metadata,
        authoringVersion: 0, courseContent: [], tag: [], instructions: [], studentsEnroled: [], ratingAndReviews: [],
        createdAt: new Date(),
      };
      await this.courses.insertOne(course, { session });
      return this.view(course);
    });
  }

  private async section(course: DraftCourse, id: Types.ObjectId, session?: ClientSession) {
    if (!course.courseContent?.some((linked) => id.equals(linked)) ||
        await this.courses.countDocuments({ courseContent: id }, { limit: 2, session }) !== 1) throw new NotFoundException();
    const section = await this.sections.findOne({ _id: id }, {
      session, projection: { sectionName: 1, subSection: 1, localDraft: 1 },
    });
    if (!section) throw new NotFoundException();
    return section;
  }

  private async lesson(section: Section, id: Types.ObjectId, session?: ClientSession) {
    if (!section.subSection?.some((linked) => id.equals(linked)) ||
        await this.sections.countDocuments({ subSection: id }, { limit: 2, session }) !== 1) throw new NotFoundException();
    const lesson = await this.lessons.findOne({ _id: id }, {
      session, projection: { title: 1, description: 1, timeDuration: 1, localDraft: 1, videoUrl: 1, mediaRevision: 1 },
    });
    if (!lesson) throw new NotFoundException();
    return lesson;
  }

  async detail(account: Account, id: Types.ObjectId) {
    if (account.accountType !== 'Instructor') throw new ForbiddenException();
    const course = await this.courses.findOne({ _id: id, instructor: account._id, status: { $in: ['Draft', 'Published'] } });
    if (!course) throw new NotFoundException();
    const sections: SectionDraftView[] = [];
    for (const sectionId of course.courseContent ?? []) {
      const section = await this.section(course, sectionId);
      const lessons: LessonDraftView[] = [];
      for (const lessonId of section.subSection ?? []) {
        const { _id, title, description, timeDuration, localDraft, videoUrl, mediaRevision } = await this.lesson(section, lessonId);
        lessons.push({ _id, title, description, timeDuration, removable: localDraft === true && !videoUrl && mediaRevision === undefined });
      }
      sections.push({
        _id: section._id, sectionName: section.sectionName, lessons,
        removable: section.localDraft === true && !lessons.length,
      });
    }
    return { ...this.view(course), sections };
  }

  private async edit(account: Account, id: Types.ObjectId, expected: unknown,
    apply: (course: DraftCourse, session: ClientSession) => Promise<unknown>) {
    if (typeof expected !== 'number' || !Number.isSafeInteger(expected) || expected < 0) throw new BadRequestException('Invalid version');
    return this.db.transaction(async (session) => {
      await this.writer(account, 'Instructor', session);
      const filter = { _id: id, instructor: account._id, status: 'Draft' as const };
      const revision = expected === 0
        ? { $or: [{ authoringVersion: 0 }, { authoringVersion: { $exists: false } }] }
        : { authoringVersion: expected };
      const course = await this.courses.findOneAndUpdate({ ...filter, ...revision },
        { $inc: { authoringVersion: 1 } }, { session, returnDocument: 'after' });
      if (!course) {
        if (!await this.courses.findOne(filter, { session, projection: { _id: 1 } })) throw new NotFoundException();
        throw new ConflictException('Draft changed');
      }
      await apply(course, session);
      return { success: true, version: course.authoringVersion };
    });
  }

  async editMetadata(account: Account, id: Types.ObjectId, body: unknown) {
    const input = fields(body, 'version', 'name', 'description', 'category', 'priceMinor');
    const metadata = draftMetadata(input);
    return this.edit(account, id, input.version, async (course, session) => {
      await this.categoryExists(metadata.category, session);
      await this.courses.updateOne({ _id: course._id }, { $set: metadata }, { session });
    });
  }

  async addSection(account: Account, id: Types.ObjectId, body: unknown) {
    const input = fields(body, 'version', 'name');
    const sectionName = text(input.name, 160);
    return this.edit(account, id, input.version, async (course, session) => {
      const _id = new Types.ObjectId();
      await this.sections.insertOne({ _id, sectionName, subSection: [], localDraft: true }, { session });
      await this.courses.updateOne({ _id: course._id }, { $push: { courseContent: _id } }, { session });
    });
  }

  async editSection(account: Account, id: Types.ObjectId, sectionId: Types.ObjectId, body: unknown) {
    const input = fields(body, 'version', 'name');
    const sectionName = text(input.name, 160);
    return this.edit(account, id, input.version, async (course, session) => {
      const section = await this.section(course, sectionId, session);
      await this.sections.updateOne({ _id: section._id }, { $set: { sectionName } }, { session });
    });
  }

  async removeSection(account: Account, id: Types.ObjectId, sectionId: Types.ObjectId, body: unknown) {
    const input = fields(body, 'version');
    return this.edit(account, id, input.version, async (course, session) => {
      const section = await this.section(course, sectionId, session);
      if (!section.localDraft || section.subSection?.length) throw new ConflictException('Only empty local draft sections can be removed');
      await this.courses.updateOne({ _id: course._id }, { $pull: { courseContent: sectionId } }, { session });
      await this.sections.deleteOne({ _id: sectionId, localDraft: true }, { session });
    });
  }

  async saveLesson(account: Account, id: Types.ObjectId, sectionId: Types.ObjectId, body: unknown, lessonId?: Types.ObjectId) {
    const input = fields(body, 'version', 'title', 'description');
    const details = { title: text(input.title, 160), description: text(input.description, 4000) };
    return this.edit(account, id, input.version, async (course, session) => {
      const section = await this.section(course, sectionId, session);
      if (lessonId) {
        await this.lesson(section, lessonId, session);
        await this.lessons.updateOne({ _id: lessonId }, { $set: details }, { session });
        return;
      }
      const _id = new Types.ObjectId();
      await this.lessons.insertOne({ _id, ...details, timeDuration: '0', localDraft: true }, { session });
      await this.sections.updateOne({ _id: sectionId }, { $push: { subSection: _id } }, { session });
    });
  }

  async removeLesson(account: Account, id: Types.ObjectId, sectionId: Types.ObjectId, lessonId: Types.ObjectId, body: unknown) {
    const input = fields(body, 'version');
    return this.edit(account, id, input.version, async (course, session) => {
      const lesson = await this.lesson(await this.section(course, sectionId, session), lessonId, session);
      const asset = await this.db.collection('private_media').findOne({ lesson: lessonId }, { session, projection: { _id: 1 } });
      const progress = await this.db.collection('courseprogresses').findOne({
        completedVideos: lessonId,
      }, { session, projection: { _id: 1 } });
      if (!lesson.localDraft || lesson.videoUrl || lesson.mediaRevision !== undefined || asset || progress) {
        throw new ConflictException('Only unlinked local draft lessons can be removed');
      }
      await this.sections.updateOne({ _id: sectionId }, { $pull: { subSection: lessonId } }, { session });
      await this.lessons.deleteOne({ _id: lessonId, localDraft: true }, { session });
    });
  }
}
