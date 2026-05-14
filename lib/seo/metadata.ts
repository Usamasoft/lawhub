import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
};

const SITE_NAME = "Global Rights & Legal Knowledge Hub";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  datePublished,
  dateModified,
  ogType = "article",
  noindex = false,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  // Cap description at 155 characters for SERP display
  const safeDesc =
    description.length > 155
      ? description.slice(0, 152) + "..."
      : description;

  const meta: Metadata = {
    title,
    description: safeDesc,
    metadataBase: new URL(getSiteUrl()),
    alternates: { canonical: url },
    openGraph: {
      title,
      description: safeDesc,
      url,
      siteName: SITE_NAME,
      type: ogType,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: safeDesc,
    },
  };

  // Keywords meta tag
  if (keywords?.length) {
    meta.keywords = keywords;
  }

  // Robots directive
  if (noindex) {
    meta.robots = { index: false, follow: true };
  } else {
    meta.robots = { index: true, follow: true };
  }

  // Article-specific Open Graph properties
  if (datePublished || dateModified) {
    meta.other = {
      ...(datePublished ? { "article:published_time": datePublished } : {}),
      ...(dateModified ? { "article:modified_time": dateModified } : {}),
    };
  }

  return meta;
}
