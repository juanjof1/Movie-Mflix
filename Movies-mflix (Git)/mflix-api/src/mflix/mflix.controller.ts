import { Controller, Get } from '@nestjs/common';
import { MflixService } from './mflix.service';

@Controller('Mflix')
export class MflixController {
  constructor(private readonly mflixService: MflixService) {}

  @Get('users')
  getUsers() {
    return this.mflixService.getUsers();
  }

  @Get('movie')
  getMovie() {
    return this.mflixService.getMovie();
  }

  @Get('comments')
  getComments() {
    return this.mflixService.getComments();
  }

  @Get('theaters')
  getTheaters() {
    return this.mflixService.getTheaters();
  }

  @Get('sessions')
  getSessions() {
    return this.mflixService.getSessions();
  }

  @Get('embedded_movie')
  getEmbeddedMovies() {
    return this.mflixService.getEmbeddedMovie();
  }
}
