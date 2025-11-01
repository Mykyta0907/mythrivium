import SplashLayout from "@/components/layout/splash/SplashLayout";
import "./globals.scss";

export const metadata = {
    title: "Mythrivium",
    description: "Create, manage, and promote NFTs easily and quickly.",
    keywords: ["NFT", "studio", "marketplace", "crypto art", "Mythrivium"],
    authors: [{name: "Mythrivium Team"}],
    url: "https://mythrivium.vercel.app",
    icons: {
        icon: "/logo/logo.png",
        shortcut: "/logo/logo.png",
        apple: "/logo/logo.png",

    },

    openGraph: {
        title: "Mythrivium",
        description: "Create, manage, and promote NFTs easily and quickly.",
        siteName: "Mythrivium",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/logo/logo.png", // або будь-яке твоє прев’ю
                width: 1200,
                height: 630,
                alt: "Mythrivium NFT Studio",
            },
        ],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export const viewport = "width=device-width, initial-scale=1";

export default function RootLayout ({children}) {
    return (
        <html lang = "en">
        <body>
        <SplashLayout>
            {children}
        </SplashLayout>
        </body>
        </html>
    )
}
