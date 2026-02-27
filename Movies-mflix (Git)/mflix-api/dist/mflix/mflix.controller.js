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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MflixController = void 0;
const common_1 = require("@nestjs/common");
const mflix_service_1 = require("./mflix.service");
let MflixController = class MflixController {
    mflixService;
    constructor(mflixService) {
        this.mflixService = mflixService;
    }
    getUsers() {
        return this.mflixService.getUsers();
    }
    getMovie() {
        return this.mflixService.getMovie();
    }
    getComments() {
        return this.mflixService.getComments();
    }
    getTheaters() {
        return this.mflixService.getTheaters();
    }
    getSessions() {
        return this.mflixService.getSessions();
    }
    getEmbeddedMovies() {
        return this.mflixService.getEmbeddedMovie();
    }
};
exports.MflixController = MflixController;
__decorate([
    (0, common_1.Get)('users'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getUsers", null);
__decorate([
    (0, common_1.Get)('movie'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getMovie", null);
__decorate([
    (0, common_1.Get)('comments'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getComments", null);
__decorate([
    (0, common_1.Get)('theaters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getTheaters", null);
__decorate([
    (0, common_1.Get)('sessions'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getSessions", null);
__decorate([
    (0, common_1.Get)('embedded_movie'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MflixController.prototype, "getEmbeddedMovies", null);
exports.MflixController = MflixController = __decorate([
    (0, common_1.Controller)('Mflix'),
    __metadata("design:paramtypes", [mflix_service_1.MflixService])
], MflixController);
//# sourceMappingURL=mflix.controller.js.map