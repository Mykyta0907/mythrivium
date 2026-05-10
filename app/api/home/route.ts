import { NextResponse } from "next/server";
import connectToDatabase from "@/helper/connectToDb";


export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);
        const dataHome = await db.collection("home").find({}).toArray();

        if (!dataHome || dataHome.length === 0) {
            return NextResponse.json({message: "No data home found"}, {status: 404});
        }
        return NextResponse.json(dataHome);

    } catch (error){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}