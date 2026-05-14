import { absoluteUrl, getSiteUrl } from "@/lib/site";

type ArticleProps = {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
};

export function articleJsonLd({
  path,
  title,
  description,
  datePublished,
  dateModified,
  keywords,
}: ArticleProps) {
  const url = absoluteUrl(path);
  const orgName = "Global Rights & Legal Knowledge Hub";
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified,
    ...(keywords?.length
      ? { keywords: keywords.slice(0, 100).join(", ") }
      : {}),
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: orgName,
      url: site,
    },
    publisher: {
      "@type": "Organization",
      name: orgName,
      url: site,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isAccessibleForFree: true,
  };
}

type FaqProps = {
  faqs: { question: string; answer: string }[];
};

export function faqPageJsonLd({ faqs }: FaqProps) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

type WebPageProps = {
  path: string;
  name: string;
  description: string;
  keywords?: string[];
};

export function webPageJsonLd({
  path,
  name,
  description,
  keywords,
}: WebPageProps) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", url: getSiteUrl(), name: "Global Rights & Legal Knowledge Hub" },
    ...(keywords?.length
      ? { keywords: keywords.slice(0, 100).join(", ") }
      : {}),
  };
}

type BreadcrumbItem = { name: string; path?: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path ? absoluteUrl(item.path) : undefined,
    })),
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Global Rights & Legal Knowledge Hub",
    url: siteUrl,
    description:
      "Structured legal orientation: country hubs, rights explainers, process guides, FAQs, and blog literacy articles.",
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Global Rights & Legal Knowledge Hub",
    url: siteUrl,
    description:
      "Independent informational publisher focused on rights literacy and procedural orientation.",
    logo: `${siteUrl}/icon.svg`,
  };
}

type HowToStep = { title: string; description: string };

export function howToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime: "P1D",
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description,
    })),
  };
}

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
