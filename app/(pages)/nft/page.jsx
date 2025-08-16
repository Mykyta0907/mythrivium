import BaseNFT from "@/components/ui/nft/ui/BaseNFT/BaseNFT";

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



export default function NFT () {
    return <BaseNFT/>

}