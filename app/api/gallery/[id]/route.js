export async function GET (request, {params}) {
    const {id} = params;

    try{
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/gallery`, {cache: "no-store"});

        if (!res.ok) {
            return new Response(
                JSON.stringify({error: "Failed to fetch galleries"}),
                {status: res.status, headers: {"Content-Type": "application/json"}}
            );
        }

        const galleries = await res.json();

        const foundGallery = galleries.find(g => g.name === id);

        if (!foundGallery) {
            return new Response(
                JSON.stringify({error: "Gallery not found"}),
                {status: 404, headers: {"Content-Type": "application/json"}}
            );
        }

        return new Response(
            JSON.stringify(foundGallery),
            {status: 200, headers: {"Content-Type": "application/json"}}
        );

    } catch (error){
        return new Response(
            JSON.stringify({error: "Failed to fetch galleries"}),
            {status: 500, headers: {"Content-Type": "application/json"}}
        )
    }
}
