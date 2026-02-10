import HomeBase from "@/components/ui/home/HomeBase/HomeBase";
import { notFound } from "next/navigation";


async function homeData() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`, {
    cache: "no-store",
    next: { revalidate: 3600 },
  });
  return await response.json();
}

export default async function Home() {
  const home = await homeData();
  if (!home) return notFound();

  return <HomeBase dataHome = {home}/>;
}







