import { absoluteUrl, getSiteUrl } from "@/lib/site";

type ArticleProps = {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
};

export function articleJsonLd({
  path,
  title,
  description,
  datePublished,
  dateModified,
}: ArticleProps) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: "Global Rights & Legal Knowledge Hub",
      url: getSiteUrl(),
    },
    publisher: {
      "@type": "Organization",
      name: "Global Rights & Legal Knowledge Hub",
      url: getSiteUrl(),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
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

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
