import HomeBase from "@/components/ui/home/ui/HomeBase/HomeBase";
export const dynamic = 'force-dynamic';

async function homeData () {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`, {
        cache: "no-store",
        next: {revalidate: 3600},
    });
    return await response.json();
}

export default async function Home () {
    const home = await homeData()

    return <HomeBase dataHome = {home}/>

}







