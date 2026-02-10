import connectToDatabase from "@/helper/connectToDb";


export async function GET(request, { params }) {
  const { slug } = await params;

  try {
    const client = await connectToDatabase();
    const db = client.db(process.env.MONGODB_DB);

    const gallery = await db.collection("gallery").findOne({
      slug: slug,
    });

    if (!gallery){
      return new Response(
          JSON.stringify({ error: "Gallery not found" }),
          { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(
        JSON.stringify(gallery),
        { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }
  catch (error) {
    return new Response(
        JSON.stringify({ error: "Internal Server Error" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
