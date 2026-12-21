import { getModelToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { CategoryService } from './category.service';

describe('CategoryService', () => {
  it('returns category records from the injected model', async () => {
    const data = [{ name: 'Synthetic category' }];
    const find = jest.fn().mockResolvedValue(data);
    const module = await Test.createTestingModule({
      providers: [CategoryService, { provide: getModelToken('Category'), useValue: { find } }],
    }).compile();
    await expect(module.get(CategoryService).showAllCategories()).resolves.toEqual({ success: true, data });
    expect(find).toHaveBeenCalledTimes(1);
    await module.close();
  });
});
