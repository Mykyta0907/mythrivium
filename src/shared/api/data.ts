import { cache } from "react";
import connectToDatabase from "@/shared/api/connectToDb";
import type { HomeData, NFTData, JobData, ServiceData } from "@/shared/types/global";

function toPlainObject<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value));
}

async function getCollection(name: string) {
  const client = await connectToDatabase();
  const dbName = process.env.MONGODB_DB;
  if (!dbName) throw new Error("MONGODB_DB environment variable is not set");
  return client.db(dbName).collection(name);
}

export async function getHomeData() {
  const collection = await getCollection("home");
  const data = await collection.find({}).toArray();

  if (!data || data.length === 0) return null;
  return toPlainObject<HomeData[]>(data);
}

export async function getNftData() {
  const collection = await getCollection("nft");
  const data = await collection.find({}).toArray();

  if (!data || data.length === 0) return null;
  return toPlainObject<NFTData[]>(data);
}

export async function getJobsData() {
  const collection = await getCollection("jobs");
  const data = await collection.find({}).toArray();

  if (!data || data.length === 0) return null;
  return toPlainObject<JobData[]>(data);
}

export async function getServicesData() {
  const collection = await getCollection("services");
  const data = await collection.find({}).toArray();

  if (!data || data.length === 0) return null;
  return toPlainObject<ServiceData[]>(data);
}

export const getGalleryItem = cache(async (slug: string) => {
  const collection = await getCollection("gallery");
  const item = await collection.findOne({ slug });

  if (!item) return null;
  return toPlainObject<NFTData>(item);
});
