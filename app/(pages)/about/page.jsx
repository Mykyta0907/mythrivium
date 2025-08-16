import AboutBase from "@/components/ui/about/ui/AboutBase/AboutBase";

export const metadata = {
    title: "About Us",
    description:
        "Learn more about Mythrivium, an innovative NFT studio helping creators, brands, and collectors bring digital assets to life with cutting-edge technology.",
    openGraph: {
        title: "About Us",
        description:
            "Discover the story behind Mythrivium. We empower creators and collectors through NFT innovation, design, and community.",
        siteName: "Mythrivium",
        type: "website",
    },
};

export default function About () {
    return <AboutBase/>
}