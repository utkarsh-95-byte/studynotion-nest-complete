import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { RatingandreviewService } from './ratingandreview.service';

describe('RatingandreviewService', () => {
  let service: RatingandreviewService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RatingandreviewService,
        { provide: getModelToken('RatingAndReview'), useValue: {} },
        { provide: getModelToken('Course'), useValue: {} },
      ],
    }).compile();

    service = module.get<RatingandreviewService>(RatingandreviewService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
