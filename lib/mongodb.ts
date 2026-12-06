import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

const uri = process.env.MONGODB_URI;
if (!uri) {
    throw new Error("MONGODB_URI is missing in the environment variables");
}

const globalForMongo = globalThis as unknown as {
    mongoClient?: MongoClient;
};

function createClient() {
    const client = new MongoClient(uri as string, {
        maxPoolSize: 10,
        maxIdleTimeMS: 5000,
        serverSelectionTimeoutMS: 10000,
    });
    if (process.env.VERCEL) attachDatabasePool(client);
    return client;
}

export const mongoClient = globalForMongo.mongoClient ?? createClient();
globalForMongo.mongoClient = mongoClient;

export const db = mongoClient.db(process.env.DB_NAME ?? "pizzahub");