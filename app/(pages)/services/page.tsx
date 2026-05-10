import BaseServices from "@/components/ui/services/ui/BaseServices/BaseServices";
import { notFound } from "next/navigation";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Services | Mythrivium",
  description:
      "Discover Mythrivium’s NFT services — from creation and smart contract deployment to marketing and community growth.",
  keywords: [
    "NFT services",
    "NFT creation",
    "NFT marketing",
    "digital art studio",
    "Mythrivium",
  ],
  openGraph: {
    title: "Mythrivium | NFT Services",
    description:
        "Explore our NFT services — creation, management, and promotion. Mythrivium helps creators and brands grow their digital presence.",
    siteName: "Mythrivium",
    type: "website",
    url: "https://mythrivium.vercel.app/services",
    images: [
      {
        url: "/logo/logo.png",
        width: 1200,
        height: 630,
        alt: "Mythrivium Studio NFT Services",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://mythrivium.vercel.app"),
};

async function servicesData() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services`,
      {
        cache: "no-store",
        next: { revalidate: 5000 },
      },
  );

  if (!response.ok){
    throw new Error("Failed to fetch data");
  }

  return await response.json();
}

export default async function Services() {
  const services = await servicesData();

  if (!services) return notFound();

  return <BaseServices servicesData = {services}/>;
}