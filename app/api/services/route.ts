import { NextResponse } from "next/server";
import connectToDatabase from "@/helper/connectToDb";


export async function GET() {
  try {
    const client = await connectToDatabase();
    const db = client.db(process.env.MONGODB_DB);
    const dataServices = await db.collection("services").find({}).toArray();

    if (!dataServices || dataServices.length === 0) {
      return NextResponse.json({ message: "No services nft found" }, { status: 404 });
    }

    return NextResponse.json(dataServices);

  }
  catch (error) {
    return NextResponse.json({ error: `Internal Server Error: ${ error }` }, { status: 500 });
  }
}

