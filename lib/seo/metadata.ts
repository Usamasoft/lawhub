import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const siteName = "Global Rights & Legal Knowledge Hub";
  return {
    title,
    description,
    metadataBase: new URL(getSiteUrl()),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "article",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
