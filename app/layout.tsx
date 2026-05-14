import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/Disclaimer";
import { MainNav } from "@/components/nav/MainNav";
import { Footer } from "@/components/Footer";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { getSiteUrl } from "@/lib/site";
import {
  JsonLdScript,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo/json-ld";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c2744",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Global Rights & Legal Knowledge Hub",
    template: "%s | Global Rights & Legal Knowledge Hub",
  },
  description:
    "Beginner-friendly legal information for Pakistan, the USA, the UK, the EU, Canada, and Australia—organized by country, rights topics, processes, and cases.",
  openGraph: {
    siteName: "Global Rights & Legal Knowledge Hub",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans min-h-dvh flex flex-col">
        <JsonLdScript data={websiteJsonLd()} />
        <JsonLdScript data={organizationJsonLd()} />
        <AdSenseLoader />
        <DisclaimerBanner />
        <MainNav />
        <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
