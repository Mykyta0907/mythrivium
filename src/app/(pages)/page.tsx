import HomeBase from "@/components/ui/home/HomeBase/HomeBase";
import { notFound } from "next/navigation";
import { getHomeData } from "@/helper/data";


export const revalidate = 3600;

export default async function Home() {
  const home = await getHomeData();
  if (!home) return notFound();

  return <HomeBase dataHome = {home}/>;
}







