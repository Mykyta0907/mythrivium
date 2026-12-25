import { ogImage } from "@/shared/config/metadata";
import ServicesView from "@/views/services/ServicesView";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getServicesData } from "@/shared/api/data";


export const revalidate = 5000;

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
        url: ogImage,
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

export default async function Services() {
  const services = await getServicesData();

  if (!services) return notFound();

  return <ServicesView servicesData = {services}/>;
}