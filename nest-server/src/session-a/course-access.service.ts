import { BadRequestException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection, Types } from 'mongoose';
import { convertSecondsToDuration } from '../common/utils/sectoduration';
import { Account, MediaAsset } from './records';

export function objectId(value: unknown, hidden = false): Types.ObjectId {
  if (typeof value !== 'string' || !/^[\da-f]{24}$/i.test(value)) {
    if (hidden) throw new NotFoundException();
    throw new BadRequestException('Invalid course identifier');
  }
  return new Types.ObjectId(value);
}

interface CourseRecord {
  _id: Types.ObjectId;
  instructor: Types.ObjectId;
  status: string;
  courseName: string;
  courseDescription: string;
  whatYouWillLearn?: string;
  thumbnail?: string;
  price: number;
  createdAt?: Date;
  instructions?: string[];
  courseContent?: Types.ObjectId[];
  studentsEnroled?: Types.ObjectId[];
}

interface SectionRecord {
  _id: Types.ObjectId;
  sectionName: string;
  subSection?: Types.ObjectId[];
}

interface LessonRecord {
  _id: Types.ObjectId;
  title: string;
  timeDuration?: string;
  description?: string;
  mediaRevision?: number;
}

export interface LessonView {
  _id: Types.ObjectId;
  title: string;
  timeDuration?: string;
  description?: string;
  videoUrl?: string;
}

export interface SectionView {
  _id: Types.ObjectId;
  sectionName: string;
  subSection: LessonView[];
}

export interface CourseSummary {
  _id: Types.ObjectId;
  courseName: string;
  courseDescription: string;
}

interface Grant {
  actor: Types.ObjectId;
  course: Types.ObjectId;
  ground: string;
  reference: string;
  active: boolean;
}

@Injectable()
export class CourseAccessService implements OnModuleInit {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  private get courses() { return this.connection.collection<CourseRecord>('courses'); }
  private get sections() { return this.connection.collection<SectionRecord>('sections'); }
  private get lessons() { return this.connection.collection<LessonRecord>('subsections'); }
  private get grants() { return this.connection.collection<Grant>('course_grants'); }
  private get assets() { return this.connection.collection<MediaAsset>('private_media'); }

  async onModuleInit() {
    await this.courses.createIndex({ courseContent: 1 });
    await this.sections.createIndex({ subSection: 1 });
    await this.grants.createIndex({ actor: 1, course: 1, ground: 1, reference: 1 }, { unique: true });
    await this.assets.createIndex({ course: 1, section: 1, lesson: 1, revision: 1 }, { unique: true });
  }

  private async permits(course: CourseRecord, account: Account): Promise<boolean> {
    if (account.accountType === 'Instructor') return course.instructor?.equals(account._id) === true;
    if (account.accountType !== 'Student' || course.status !== 'Published') return false;

    const grounds = await this.grants.find({ actor: account._id, course: course._id }).toArray();
    if (grounds.some((grant) => grant.active === true)) return true;
    if (grounds.some((grant) => grant.ground === 'legacy-enrollment')) return false;

    return !!account.courses?.some((id) => course._id.equals(id)) &&
      !!course.studentsEnroled?.some((id) => account._id.equals(id));
  }

  private async linkedSection(course: CourseRecord, id: Types.ObjectId) {
    if (!course.courseContent?.some((section) => id.equals(section))) return null;
    const parents = await this.courses.countDocuments({ courseContent: id }, { limit: 2 });
    return parents === 1 ? this.sections.findOne({ _id: id }) : null;
  }

  private async linkedLesson(section: SectionRecord, id: Types.ObjectId) {
    if (!section.subSection?.some((lesson) => id.equals(lesson))) return null;
    const parents = await this.sections.countDocuments({ subSection: id }, { limit: 2 });
    return parents === 1 ? this.lessons.findOne({ _id: id }, {
      projection: { title: 1, timeDuration: 1, description: 1, mediaRevision: 1 },
    }) : null;
  }

  private eligibleAsset() {
    return { state: 'eligible' as const, previousDelivery: { $in: ['never-public', 'disabled'] as ('never-public' | 'disabled')[] } };
  }

  async catalogue(): Promise<{ success: true; data: CourseSummary[] }> {
    const data = await this.courses.find({ status: 'Published' }, {
      projection: { courseName: 1, courseDescription: 1 },
    }).sort({ _id: 1 }).limit(100).toArray();
    return { success: true, data };
  }

  async details(id: Types.ObjectId, account?: Account) {
    const course = await this.courses.findOne({ _id: id, ...(account ? {} : { status: 'Published' }) });
    if (!course || (account && !await this.permits(course, account))) throw new NotFoundException();

    const teacher = await this.connection.collection<Account>('users').findOne({ _id: course.instructor }, {
      projection: { firstName: 1, lastName: 1 },
    });
    const validLessons = new Set<string>();
    let seconds = 0;
    const courseContent: SectionView[] = [];
    for (const sectionId of course.courseContent ?? []) {
      const section = await this.linkedSection(course, sectionId);
      if (!section) continue;
      const lessons: LessonView[] = [];
      for (const lessonId of section.subSection ?? []) {
        const lesson = await this.linkedLesson(section, lessonId);
        if (!lesson) continue;
        const { _id, title, timeDuration } = lesson;
        seconds += Math.max(0, Number.parseInt(timeDuration ?? '', 10) || 0);
        validLessons.add(String(_id));
        const item = { _id, title, timeDuration };
        if (!account) {
          lessons.push(item);
          continue;
        }
        const asset = Number.isSafeInteger(lesson.mediaRevision) && await this.assets.findOne({
          course: id, section: section._id, lesson: _id, revision: lesson.mediaRevision, ...this.eligibleAsset(),
        }, { projection: { _id: 1 } });
        lessons.push({ ...item, description: lesson.description, ...(asset ? { videoUrl: '/api/v1/media/' + asset._id } : {}) });
      }
      courseContent.push({ _id: section._id, sectionName: section.sectionName, subSection: lessons });
    }
    const { _id, courseName, courseDescription, thumbnail, price, createdAt, whatYouWillLearn, instructions } = course;
    const courseDetails = {
      _id, courseName, courseDescription, thumbnail, price, createdAt, whatYouWillLearn, instructions,
      instructor: teacher, enrollmentCount: course.studentsEnroled?.length ?? 0, ratingAndReviews: [],
      courseContent,
    };
    const data = { courseDetails, totalDuration: convertSecondsToDuration(seconds) };
    if (!account) return { success: true, data };
    const progress = await this.connection.collection<{ completedVideos: Types.ObjectId[] }>('courseprogresses')
      .findOne({ courseID: id, userId: account._id }, { projection: { completedVideos: 1 } });
    const completedVideos = account.accountType === 'Student'
      ? (progress?.completedVideos ?? []).filter((lesson) => validLessons.has(String(lesson))) : [];
    return { success: true, data: { ...data, completedVideos } };
  }

  async media(id: Types.ObjectId, account: Account): Promise<MediaAsset> {
    const asset = await this.assets.findOne({ _id: id, ...this.eligibleAsset() });
    if (!asset) throw new NotFoundException();
    const course = await this.courses.findOne({ _id: asset.course });
    if (!course || !await this.permits(course, account)) throw new NotFoundException();
    const section = await this.linkedSection(course, asset.section);
    const lesson = section && await this.linkedLesson(section, asset.lesson);
    if (!lesson || !Number.isSafeInteger(asset.revision) || lesson.mediaRevision !== asset.revision) throw new NotFoundException();
    return asset;
  }
}
