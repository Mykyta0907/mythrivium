import BaseServices from "@/components/ui/services/ui/BaseServices/BaseServices";


export const metadata = {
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

export default function Services () {
    return <BaseServices/>
}