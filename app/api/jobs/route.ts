import { NextResponse } from "next/server";
import connectToDatabase from "@/helper/connectToDb";

export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);

        const dataJobs = await db.collection("jobs").find({}).toArray();

        if (!dataJobs || dataJobs.length === 0) {
            return NextResponse.json({message: "No data jobs found"}, {status: 404});
        }

        return NextResponse.json(dataJobs);

    } catch (error){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}