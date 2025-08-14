import connectToDatabase from "@/helper/connectToDb";


export async function GET () {
    try{
        const {db} = await connectToDatabase();
        const dataHome = await db.collection("home").find({}).toArray();

        if (!dataHome || dataHome.length === 0) {
            return new Response(
                JSON.stringify({message: "No data home found"}),
                {status: 404, headers: {"Content-Type": "application/json"}}
            );
        }
        return new Response(
            JSON.stringify(dataHome),
            {status: 200, headers: {"Content-Type": "application/json"}}
        );

    } catch (error){
        console.error("Database error:", error);

        return new Response(
            JSON.stringify({error: "Internal Server Error"}),
            {status: 500, headers: {"Content-Type": "application/json"}}
        );
    }
}