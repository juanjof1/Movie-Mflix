import { MflixService } from './mflix.service';
export declare class MflixController {
    private readonly mflixService;
    constructor(mflixService: MflixService);
    getUsers(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getMovie(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getComments(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getTheaters(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getSessions(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getEmbeddedMovies(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
}
