import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/Disclaimer";
import { MainNav } from "@/components/nav/MainNav";
import { Footer } from "@/components/Footer";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { getSiteUrl } from "@/lib/site";
import {
  websiteJsonLd,
  organizationJsonLd,
  JsonLdScript,
} from "@/lib/seo/json-ld";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Global Rights & Legal Knowledge Hub — Country Guides, Rights & Process",
    template: "%s | Global Rights & Legal Knowledge Hub",
  },
  description:
    "Independent legal orientation: country hubs, know-your-rights topics, court and police process guides, FAQs, and blog explainers. Informational only—not legal advice.",
  keywords: [
    "legal information",
    "know your rights",
    "legal process guides",
    "country law overviews",
    "civil and criminal basics",
    "tenant rights",
    "employee rights",
    "legal FAQ",
    "legal blog",
  ],
  openGraph: {
    siteName: "Global Rights & Legal Knowledge Hub",
    locale: "en_US",
    type: "website",
    url: siteUrl,
    title:
      "Global Rights & Legal Knowledge Hub — Country Guides, Rights & Process",
    description:
      "Structured legal information across major jurisdictions: rights, processes, cases, and FAQs. Verify locally; content is not tailored advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Rights & Legal Knowledge Hub",
    description:
      "Rights explainers, process checklists, and country legal hubs—written for clarity, not attorney-client guidance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    "google-adsense-account": process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteLd = websiteJsonLd();
  const orgLd = organizationJsonLd();

  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${ibmPlexSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
      </head>
      <body className="font-sans min-h-dvh flex flex-col">
        <JsonLdScript data={websiteLd} />
        <JsonLdScript data={orgLd} />
        <AdSenseLoader />
        <DisclaimerBanner />
        <MainNav />
        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
