import HomeView from "@/views/home/HomeView";
import { notFound } from "next/navigation";
import { getHomeData } from "@/shared/api/data";


export const revalidate = 3600;

export default async function Home() {
  const home = await getHomeData();
  if (!home) return notFound();

  return <HomeView dataHome = {home}/>;
}







