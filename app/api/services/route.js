import connectToDatabase from "@/helper/connectToDb";


export async function GET() {
  try {
    const client = await connectToDatabase();
    const db = client.db(process.env.MONGODB_DB);
    const dataServices = await db.collection("services").find({}).toArray();

    if (!dataServices || dataServices.length === 0){
      return new Response(
          JSON.stringify({ message: "No services nft found" }),
          { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(JSON.stringify(dataServices));

  }
  catch (error) {

    return new Response(
        JSON.stringify({ error: "Internal Server Error" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}

