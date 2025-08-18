import connectToDatabase from "@/helper/connectToDb";

export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);
        const dataGallery = await db.collection("gallery").find({}).toArray();

        if (!dataGallery || !dataGallery.length === 0) {
            return new Response(
                JSON.stringify({message: "No data gallery found"}),
                {status: 404, headers: {"Content-Type": "application/json"}}
            )
        }
        return new Response(JSON.stringify(dataGallery));

    } catch (error){
        console.error("Database error:", error);

        return new Response(
            JSON.stringify({error: "Internal Server Error"}),
            {status: 500, headers: {"Content-Type": "application/json"}}
        );
    }
}