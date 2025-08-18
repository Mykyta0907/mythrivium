import SplashLayout from "@/components/layout/Splash/SplashLayout/SplashLayout";
import "./globals.scss";

export const metadata = {
    title: "Mythrivium",
    description: "Create, manage, and promote NFTs easily and quickly.",
    keywords: ["NFT", "studio", "marketplace", "crypto art", "Mythrivium"],
    authors: [{name: "Mythrivium Team"}],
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
