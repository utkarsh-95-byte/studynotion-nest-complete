import { Test } from '@nestjs/testing';
import { DiscussionsController } from './discuss.controller';
import { DiscussionsService } from './discuss.service';

describe('DiscussionsController', () => {
  it('passes the discussion identifier to its service', async () => {
    const record = { _id: 'synthetic-discussion' };
    const findOne = jest.fn().mockResolvedValue(record);
    const module = await Test.createTestingModule({
      controllers: [DiscussionsController],
      providers: [{ provide: DiscussionsService, useValue: { findOne } }],
    }).compile();
    await expect(module.get(DiscussionsController).findOne(record._id)).resolves.toEqual(record);
    expect(findOne).toHaveBeenCalledWith(record._id);
    await module.close();
  });
});
