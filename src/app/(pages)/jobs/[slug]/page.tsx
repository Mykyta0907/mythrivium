import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getGalleryItem } from "@/helper/data";


export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const foundItem = await getGalleryItem(decodedSlug);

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

export default async function JobId({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const popUp = await getGalleryItem(decodedSlug);
  if (!popUp) return notFound();

  return <BasePopUp foundItem = {popUp}/>;
}