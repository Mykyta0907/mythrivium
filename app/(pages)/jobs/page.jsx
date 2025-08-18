import JobsBase from "@/components/ui/jobs/ui/JobsBase/JobsBase";

export const dynamic = 'force-dynamic';

export const metadata = {
    title: "Jobs",
    description:
        "Join Mythrivium and shape the future of NFTs. Explore open positions, grow with a passionate team, and build innovative digital experiences.",
    openGraph: {
        title: "Jobs – Work at Mythrivium",
        description:
            "We’re hiring! Join the Mythrivium team and help redefine the NFT space with creativity, technology, and community.",
        siteName: "Mythrivium",
        type: "website",
    },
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
