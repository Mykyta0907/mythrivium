import { ogImage } from "@/shared/config/metadata";
import JobsView from "@/views/jobs/JobsView";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getJobsData } from "@/shared/api/data";


export const revalidate = 5000;

export const metadata: Metadata = {
  title: "Work | Mythrivium",
  description: "NFT collections made by the Mythrivium studio.",
  openGraph: {
    title: "Work | Mythrivium",
    description: "NFT collections made by the Mythrivium studio.",
    siteName: "Mythrivium",
    type: "website",
    url: "https://mythrivium.vercel.app/jobs",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Work by Mythrivium" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | Mythrivium",
    description: "NFT collections made by the Mythrivium studio.",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://mythrivium.vercel.app"),
};


export default async function Jobs() {
  const jobs = await getJobsData();
  if (!jobs) return notFound();

  return <JobsView jobsData = {jobs}/>;
}
