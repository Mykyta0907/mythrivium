import connectToDatabase from "@/helper/connectToDb";

export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);

        const dataJobs = await db.collection("jobs").find({}).toArray();

        if (!dataJobs || dataJobs.length === 0) {
            return new Response(
                JSON.stringify({message: "No data jobs found"}),
                {status: 404, headers: {"Content-Type": "application/json"}}
            )
        }

        return new Response(JSON.stringify(dataJobs));

    } catch (error){
        console.error("Database error:", error);

        return new Response(
            JSON.stringify({error: "Internal Server Error"}),
            {status: 500, headers: {"Content-Type": "application/json"}}
        );
    }
}