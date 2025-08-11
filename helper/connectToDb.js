import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

export default async function connectToDatabase() {
    const client = await MongoClient.connect(uri);
    const db = client.db(dbName);
    return { client, db };
}