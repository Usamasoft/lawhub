import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  /** Up to 100 unique keywords for meta keywords tag */
  keywords?: string[];
  ogType?: "website" | "article";
  noindex?: boolean;
};

const SITE = "Global Rights & Legal Knowledge Hub";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "article",
  noindex = false,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const safeDesc =
    description.length > 160
      ? description.slice(0, 157).trimEnd() + "…"
      : description;

  const meta: Metadata = {
    title,
    description: safeDesc,
    metadataBase: new URL(getSiteUrl()),
    alternates: {
      canonical: url,
      languages: { "x-default": url, en: url },
    },
    openGraph: {
      title,
      description: safeDesc,
      url,
      siteName: SITE,
      type: ogType,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: safeDesc,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    authors: [{ name: SITE, url: getSiteUrl() }],
    creator: SITE,
    publisher: SITE,
    category: "law",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };

  if (noindex) {
    meta.robots = { index: false, follow: true };
  }

  if (keywords?.length) {
    meta.keywords = keywords.slice(0, 100);
  }

  return meta;
}
