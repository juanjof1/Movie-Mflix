import { Test, TestingModule } from '@nestjs/testing';
import { MflixService } from './mflix.service';

describe('MflixService', () => {
  let service: MflixService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MflixService],
    }).compile();

    service = module.get<MflixService>(MflixService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
