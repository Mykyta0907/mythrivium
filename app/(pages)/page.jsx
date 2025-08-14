import HomeBase from "@/components/ui/home/ui/HomeBase/HomeBase";

async function homeData () {
    const response = await fetch("http://localhost:3000/api/home", {
        cache: "force-cache",
        next: {revalidate: 3600},
    });
    return await response.json();
}

export default async function Home () {
    const home = await homeData()

    return <HomeBase dataHome = {home}/>

}







