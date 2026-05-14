import { absoluteUrl, getSiteUrl } from "@/lib/site";

const SITE_NAME = "Global Rights & Legal Knowledge Hub";

/* ------------------------------------------------------------------ */
/*  Article JSON-LD                                                    */
/* ------------------------------------------------------------------ */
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
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified,
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  FAQ Page JSON-LD                                                   */
/* ------------------------------------------------------------------ */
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

/* ------------------------------------------------------------------ */
/*  WebSite JSON-LD (global — enables sitelinks search box in SERPs)   */
/* ------------------------------------------------------------------ */
export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "GRLKH",
    url: siteUrl,
    description:
      "Country legal overviews, rights explainers, process guides, and FAQs—informational only, not tailored legal advice.",
    inLanguage: "en",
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

/* ------------------------------------------------------------------ */
/*  Organization JSON-LD (global — establishes entity identity)        */
/* ------------------------------------------------------------------ */
export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "GRLKH",
    url: siteUrl,
    description:
      "Independent legal information hub covering major jurisdictions—always verify with official sources and qualified counsel.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "information inquiries",
      url: `${siteUrl}/contact`,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  BreadcrumbList JSON-LD                                             */
/* ------------------------------------------------------------------ */
type BreadcrumbItem = {
  name: string;
  href?: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href
        ? {
            item: item.href.startsWith("http")
              ? item.href
              : `${siteUrl}${item.href}`,
          }
        : {}),
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  HowTo JSON-LD (for process/step-by-step pages)                     */
/* ------------------------------------------------------------------ */
type HowToStep = {
  title: string;
  description: string;
};

type HowToProps = {
  name: string;
  description: string;
  steps: HowToStep[];
};

export function howToJsonLd({ name, description, steps }: HowToProps) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description,
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  ItemList JSON-LD (for index/listing pages)                         */
/* ------------------------------------------------------------------ */
type ListItemData = {
  name: string;
  url: string;
  description?: string;
  position?: number;
};

export function itemListJsonLd(name: string, items: ListItemData[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: item.position ?? i + 1,
      name: item.name,
      url: item.url.startsWith("http") ? item.url : `${siteUrl}${item.url}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  JSON-LD Script renderer                                            */
/* ------------------------------------------------------------------ */
export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
