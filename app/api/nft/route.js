import connectToDatabase from "@/helper/connectToDb";

export async function GET () {
    try{
        const client = await connectToDatabase();
        const db = client.db(process.env.MONGODB_DB);
        const dataNft = await db.collection("nft").find({}).toArray();

        if (!dataNft || dataNft.length === 0) {
            return new Response(
                JSON.stringify({message: "No data nft found"}),
                {status: 404, headers: {"Content-Type": "application/json"}}
            );
        }

        return new Response(JSON.stringify(dataNft));

    }catch (error){
        console.error("Database error:", error);

        return new Response(
            JSON.stringify({error: "Internal Server Error"}),
            {status: 500, headers: {"Content-Type": "application/json"}}
        );
    }
}

