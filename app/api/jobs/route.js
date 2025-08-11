import connectToDatabase from "@/helper/connectToDb";

export async function GET () {

    const { db } = await connectToDatabase();
    const dataJobs = await db.collection("jobs").find({}).toArray();

    return new Response(JSON.stringify(dataJobs));
}