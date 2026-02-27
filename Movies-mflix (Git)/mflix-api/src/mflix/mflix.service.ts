import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MflixService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  async getUsers() {
    try {
      return await this.connection.db!
        .collection('users')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo users');
    }
  }

  async getMovie() {
    try {
      return await this.connection.db!
        .collection('movie')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo movies');
    }
  }

  async getComments() {
    try {
      return await this.connection.db!
        .collection('comments')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo comments');
    }
  }

  async getTheaters() {
    try {
      return await this.connection.db!
        .collection('theaters')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo theaters');
    }
  }

  async getSessions() {
    try {
      return await this.connection.db!
        .collection('sessions')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo sessions');
    }
  }

  async getEmbeddedMovie() {
    try {
      return await this.connection.db!
        .collection('embedded_movie')
        .find()
        .limit(100)
        .toArray();
    } catch (error) {
      throw new InternalServerErrorException('Error obteniendo embedded_movies');
    }
  }
}
