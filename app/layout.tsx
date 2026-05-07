import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/Disclaimer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { getSiteUrl } from "@/lib/site";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
});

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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans min-h-dvh flex flex-col">
        <AdSenseLoader />
        <DisclaimerBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
