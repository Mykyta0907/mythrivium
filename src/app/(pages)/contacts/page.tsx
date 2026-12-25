import { ogImage } from "@/shared/config/metadata";
import ContactsView from "@/views/contacts/ContactsView";


export const metadata = {
    title: "Contact Us | Mythrivium",
    description:
        "Get in touch with the Mythrivium team for NFT services, partnerships, and support. We’re here to help you bring your digital vision to life.",
    keywords: [
        "contact Mythrivium",
        "NFT support",
        "NFT studio contact",
        "crypto art collaboration",
        "Mythrivium partnerships",
    ],
    openGraph: {
        title: "Contact Mythrivium | Get in Touch",
        description:
            "Reach out to Mythrivium for inquiries, collaborations, or support. Let’s create the future of NFTs together.",
        siteName: "Mythrivium",
        type: "website",
        url: "https://mythrivium.vercel.app/contacts",
        images: [
            {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: "Contact Mythrivium NFT Studio",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact Mythrivium | NFT Studio Support & Partnerships",
        description:
            "Connect with Mythrivium for NFT services, collaborations, or help with your digital art projects.",
        images: [ogImage],
    },
    robots: {
        index: true,
        follow: true,
    },
    metadataBase: new URL("https://mythrivium.vercel.app"),
};


export default function Contacts () {
    return <ContactsView/>;

}