import BaseNFT from "@/components/ui/nft/ui/BaseNFT/BaseNFT";
export const dynamic = 'force-dynamic';

async function nftData () {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/nft`, {
        cache: "no-store",
        next: {revalidate: 5000},
    });
    return await response.json();
}

export const metadata = {
    title: "NFT Collection",
    description:
        "Explore unique digital art and collectibles on Mythrivium. Own, trade, and showcase NFTs that bring creativity to the blockchain.",
    openGraph: {
        title: "NFT Collection",
        description:
            "Discover Mythrivium’s NFT collection: exclusive digital assets and rare artworks for collectors worldwide.",
        siteName: "Mythrivium",
        type: "website",
    },
};

export default async function NFT () {
    const nft = await nftData();
    return <BaseNFT nftData = {nft}/>
}