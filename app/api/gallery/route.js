import connectToDatabase from "@/helper/connectToDb";


export async function GET () {
    const { db } = await connectToDatabase();
    const dataGallery = await db.collection("gallery").find({}).toArray();

    return new Response(JSON.stringify(dataGallery));
}