import type { Metadata } from "next";
import { Bricolage_Grotesque, Montserrat } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { logoIcon, logoMark } from "@/shared/config/constants";
import { ogImage } from "@/shared/config/metadata";
import MotionProvider from "@/shared/ui/MotionProvider";
import SiteHeader from "@/widgets/site-header/SiteHeader";
import SiteFooter from "@/widgets/site-footer/SiteFooter";
import "./globals.scss";


const body = Montserrat({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-display" });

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
    icon: logoMark,
    shortcut: logoMark,
    apple: logoIcon,
  },

  openGraph: {
    title: "Mythrivium",
    description: "Create, manage, and promote NFTs easily and quickly.",
    siteName: "Mythrivium",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImage,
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
      <html lang="en" data-scroll-behavior="smooth" className={ `${ body.variable } ${ display.variable }` }>
      <body>
      <MotionProvider>
        <SiteHeader/>
        <main>{ children }</main>
        <SiteFooter/>
      </MotionProvider>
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
