"use client";

import Script from "next/script";

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export function AdSenseLoader() {
  if (!client) return null;
  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
