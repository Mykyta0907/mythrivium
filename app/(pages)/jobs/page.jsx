import JobsBase from "@/components/ui/jobs/ui/JobsBase";

export const dynamic = 'force-dynamic';

export const metadata = {
    title: "Jobs | Mythrivium",
    description:
        "Join Mythrivium and help shape the future of NFTs. Explore open positions, grow your career, and build innovative digital experiences with our creative team.",
    keywords: [
        "Mythrivium jobs",
        "NFT careers",
        "crypto art jobs",
        "blockchain studio hiring",
        "Mythrivium team",
    ],
    openGraph: {
        title: "Work at Mythrivium | NFT Careers",
        description:
            "We’re hiring! Be part of the Mythrivium team and redefine the NFT world through creativity, technology, and collaboration.",
        siteName: "Mythrivium",
        type: "website",
        url: "https://mythrivium.vercel.app/jobs",
        images: [
            {
                url: "/logo/logo.png",
                width: 1200,
                height: 630,
                alt: "Mythrivium Careers – Join the Team",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Join Mythrivium | NFT Careers & Jobs",
        description:
            "Explore career opportunities at Mythrivium — a next-gen NFT studio creating digital experiences for the future.",
        images: ["/logo/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
    },
    metadataBase: new URL("https://mythrivium.vercel.app"),
};

async function jobsData () {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/jobs`, {
        cache: "no-store",
        next: {revalidate: 5000},
    });
    return await response.json();
}

export default async function Jobs () {
    const jobs = await jobsData();
    return <JobsBase jobsData = {jobs}/>;
}
