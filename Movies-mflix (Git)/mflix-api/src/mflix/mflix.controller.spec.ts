import { Test, TestingModule } from '@nestjs/testing';
import { MflixController } from './mflix.controller';

describe('MflixController', () => {
  let controller: MflixController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MflixController],
    }).compile();

    controller = module.get<MflixController>(MflixController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
