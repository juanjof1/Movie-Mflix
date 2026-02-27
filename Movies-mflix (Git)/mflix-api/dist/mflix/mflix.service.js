"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MflixService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let MflixService = class MflixService {
    connection;
    constructor(connection) {
        this.connection = connection;
    }
    async getUsers() {
        try {
            return await this.connection.db
                .collection('users')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo users');
        }
    }
    async getMovie() {
        try {
            return await this.connection.db
                .collection('movie')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo movies');
        }
    }
    async getComments() {
        try {
            return await this.connection.db
                .collection('comments')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo comments');
        }
    }
    async getTheaters() {
        try {
            return await this.connection.db
                .collection('theaters')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo theaters');
        }
    }
    async getSessions() {
        try {
            return await this.connection.db
                .collection('sessions')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo sessions');
        }
    }
    async getEmbeddedMovie() {
        try {
            return await this.connection.db
                .collection('embedded_movie')
                .find()
                .limit(100)
                .toArray();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error obteniendo embedded_movies');
        }
    }
};
exports.MflixService = MflixService;
exports.MflixService = MflixService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectConnection)()),
    __metadata("design:paramtypes", [mongoose_2.Connection])
], MflixService);
//# sourceMappingURL=mflix.service.js.map