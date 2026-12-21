import { getModelToken } from '@nestjs/mongoose';
import { MailService } from '../common/mailsender/sendmail';
import { Test, TestingModule } from '@nestjs/testing';
import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseService,
        { provide: getModelToken('Course'), useValue: {} },
        { provide: getModelToken('User'), useValue: {} },
        { provide: getModelToken('Category'), useValue: {} },
        { provide: getModelToken('Courseprogress'), useValue: {} },
        { provide: getModelToken('Section'), useValue: {} },
        { provide: getModelToken('SubSection'), useValue: {} },
        { provide: MailService, useValue: {} },
      ],
    }).compile();

    service = module.get<CourseService>(CourseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
