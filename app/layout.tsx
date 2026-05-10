import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SplashLayout from "@/components/layout/splash/SplashLayout";
import "./globals.scss";


import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Mythrivium",
  description: "Create, manage, and promote NFTs easily and quickly.",
  keywords: [
    "NFT",
    "studio",
    "marketplace",
    "crypto art",
    "Mythrivium",
  ],
  authors: [{ name: "Mythrivium Team" }],
  metadataBase: new URL("https://mythrivium.vercel.app"),
  icons: {
    icon: "https://res.cloudinary.com/dvcngotdn/image/upload/v1770750663/logo_ipbkr0.png",
    shortcut: "https://res.cloudinary.com/dvcngotdn/image/upload/v1770750663/logo_ipbkr0.png",
    apple: "https://res.cloudinary.com/dvcngotdn/image/upload/v1770750663/logo_ipbkr0.png",

  },

  openGraph: {
    title: "Mythrivium",
    description: "Create, manage, and promote NFTs easily and quickly.",
    siteName: "Mythrivium",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dvcngotdn/image/upload/v1770750663/logo_ipbkr0.png",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="uk">
      <body>
      <SplashLayout>
        { children }
      </SplashLayout>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-PHDR7GW24R" strategy="afterInteractive"/>
      <Script id="google-analytics" strategy="afterInteractive">
        { `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PHDR7GW24R');
          ` }
      </Script>
      <SpeedInsights/>
      </body>
      </html>
  );
}
