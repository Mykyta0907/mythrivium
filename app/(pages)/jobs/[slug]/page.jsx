import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp";
import { notFound } from "next/navigation";


export async function generateMetadata({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const foundItem = await fetchJobId(decodedSlug);

  if (!foundItem){
    return {
      title: "Not found",
      description: "Not found",
    };
  }

  return {
    title: foundItem.name,
    description: foundItem.collectionDescription,
  };
}

async function fetchJobId(slug) {
  const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/gallery/${slug}`,
      { cache: "no-store" },
  );

  console.log('slug',slug);
  if (!res.ok) return null;
  return res.json();
}

export default async function JobId({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const popUp = await fetchJobId(decodedSlug);
  if (popUp) return notFound();

  return <BasePopUp foundItem = {popUp}/>;
}