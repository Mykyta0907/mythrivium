import { NextResponse, NextRequest } from "next/server";
import connectToDatabase from "@/helper/connectToDb";


export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const client = await connectToDatabase();
    const db = client.db(process.env.MONGODB_DB);
    const gallery = await db.collection("gallery").findOne({
      slug: slug,
    });

    if (!gallery) {
      return NextResponse.json({ error: "Gallery not found" }, { status: 404 });
    }

    return NextResponse.json(gallery);
  }
  catch (error) {
    return NextResponse.json({ error: `Internal Server Error: ${ error }` }, { status: 500 });
  }
}
