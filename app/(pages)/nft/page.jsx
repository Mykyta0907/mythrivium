import BaseNFT from "@/components/ui/nft/ui/BaseNFT";

export const dynamic = 'force-dynamic';

export const metadata = {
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
                url: "/logo/logo.png",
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

async function nftData () {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/nft`, {
        cache: "no-store",
        next: {revalidate: 5000},
    });
    return await response.json();
}

export default async function NFT () {
    const nft = await nftData();
    return <BaseNFT nftData = {nft}/>
}