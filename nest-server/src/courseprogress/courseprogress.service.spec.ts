import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { CourseprogressService } from './courseprogress.service';

describe('CourseprogressService', () => {
  let service: CourseprogressService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseprogressService,
        { provide: getModelToken('Courseprogress'), useValue: {} },
        { provide: getModelToken('SubSection'), useValue: {} },
      ],
    }).compile();

    service = module.get<CourseprogressService>(CourseprogressService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
