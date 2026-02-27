import { Connection } from 'mongoose';
export declare class MflixService {
    private readonly connection;
    constructor(connection: Connection);
    getUsers(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getMovie(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getComments(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getTheaters(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getSessions(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
    getEmbeddedMovie(): Promise<import("mongodb").WithId<import("bson").Document>[]>;
}
