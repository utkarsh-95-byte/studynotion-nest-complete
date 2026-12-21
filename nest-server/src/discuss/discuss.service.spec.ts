import { getModelToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { DiscussionsService } from './discuss.service';

describe('DiscussionsService', () => {
  it('requests both author projections on a discussion read', async () => {
    const record = { _id: 'synthetic-discussion' };
    const commentAuthor = jest.fn().mockResolvedValue(record);
    const author = jest.fn().mockReturnValue({ populate: commentAuthor });
    const findById = jest.fn().mockReturnValue({ populate: author });
    const module = await Test.createTestingModule({
      providers: [
        DiscussionsService,
        { provide: getModelToken('Discussion'), useValue: { findById } },
        { provide: getModelToken('User'), useValue: {} },
      ],
    }).compile();
    await expect(module.get(DiscussionsService).findOne(record._id)).resolves.toEqual(record);
    expect(findById).toHaveBeenCalledWith(record._id);
    expect(author).toHaveBeenCalledWith('user');
    expect(commentAuthor).toHaveBeenCalledWith('comments.user');
    await module.close();
  });
});
