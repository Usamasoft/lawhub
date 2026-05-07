import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/Disclaimer";
import { MainNav } from "@/components/nav/MainNav";
import { Footer } from "@/components/Footer";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { getSiteUrl } from "@/lib/site";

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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans min-h-dvh flex flex-col">
        <AdSenseLoader />
        <DisclaimerBanner />
        <MainNav />
        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
