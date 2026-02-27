import { Module } from '@nestjs/common';
import { MflixController } from './mflix.controller';
import { MflixService } from './mflix.service';

@Module({
  controllers: [MflixController],
  providers: [MflixService]
})
export class MflixModule {}
