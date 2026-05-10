import { NextResponse } from "next/server";
import connectToDatabase from "@/helper/connectToDb";

export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);
        const dataNft = await db.collection("nft").find({}).toArray();

        if (!dataNft || dataNft.length === 0) {
            return NextResponse.json({message: "No data nft found"}, {status: 404});
        }

        return NextResponse.json(dataNft);

    }catch (error){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}

