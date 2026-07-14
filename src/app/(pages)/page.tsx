import HomeBase from "@/views/home/HomeBase";
import { notFound } from "next/navigation";
import { getHomeData } from "@/shared/api/data";


export const revalidate = 3600;

export default async function Home() {
  const home = await getHomeData();
  if (!home) return notFound();

  return <HomeBase dataHome = {home}/>;
}







