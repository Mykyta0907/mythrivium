import { ogImage } from "@/shared/config/metadata";
import NftView from "@/views/nft/NftView";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getNftData } from "@/shared/api/data";


export const revalidate = 5000;


export const metadata: Metadata = {
  title: "NFT Collection | Mythrivium",
  description:
      "Explore Mythrivium’s NFT Collection — unique digital art, rare collectibles, and creative assets powered by blockchain technology.",
  keywords: [
    "NFT collection",
    "digital art",
    "crypto art",
    "NFT marketplace",
    "Mythrivium",
  ],
  openGraph: {
    title: "Mythrivium | NFT Collection",
    description:
        "Discover exclusive NFTs and digital artworks on Mythrivium. Collect, trade, and showcase your creative digital assets.",
    siteName: "Mythrivium",
    type: "website",
    url: "https://mythrivium.vercel.app/nft",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Mythrivium NFT Collection",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://mythrivium.vercel.app"),
};

export default async function NFT() {
  const nft = await getNftData();

  if (!nft) return notFound();

  return <NftView nftData = {nft}/>;
}