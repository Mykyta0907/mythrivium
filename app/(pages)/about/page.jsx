import AboutBase from "@/components/ui/about/ui/AboutBase";

export const metadata = {
    title: "About Us | Mythrivium",
    description:
        "Learn more about Mythrivium — an innovative NFT studio empowering creators, brands, and collectors to bring digital assets to life through design and technology.",
    keywords: [
        "about Mythrivium",
        "NFT studio",
        "digital art creators",
        "crypto art team",
        "Mythrivium company",
    ],
    openGraph: {
        title: "About Mythrivium | NFT Studio & Digital Innovation",
        description:
            "Discover the story behind Mythrivium — a creative NFT studio connecting art, technology, and community.",
        siteName: "Mythrivium",
        type: "website",
        url: "https://mythrivium.vercel.app/about",
        images: [
            {
                url: "/logo/logo.png",
                width: 1200,
                height: 630,
                alt: "About Mythrivium NFT Studio",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "About Mythrivium | NFT Studio & Digital Art Innovators",
        description:
            "Meet Mythrivium — the NFT studio helping creators and brands craft the future of digital art and blockchain experiences.",
        images: ["/logo/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
    },
    metadataBase: new URL("https://mythrivium.vercel.app"),
};


export default function About () {
    return <AboutBase/>
}