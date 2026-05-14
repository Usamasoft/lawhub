/**
 * SEO keyword lists for Global Rights & Legal Knowledge Hub.
 * Meta keywords are optional signals; titles, descriptions, and body copy matter most.
 */

export const HOMEPAGE_KEYWORDS: string[] = [
  "know your rights",
  "legal information hub",
  "civil rights overview",
  "criminal procedure basics",
  "legal process explained",
  "country legal guides",
  "tenant rights",
  "employee rights",
  "consumer protection",
  "arrest rights",
  "police complaint process",
  "court process overview",
  "civil lawsuit basics",
  "bail process overview",
  "legal FAQ",
  "legal glossary",
  "how courts work",
  "evidence basics",
  "legal research",
  "statutory interpretation",
  "cross-border legal issues",
  "immigration rights overview",
  "workplace complaints",
  "housing law basics",
  "legal disclaimer",
  "informational legal content",
  "legal orientation",
  "rights by country",
  "Pakistan law overview",
  "United States law overview",
  "United Kingdom law overview",
  "Canada law overview",
  "Australia law overview",
  "European Union law overview",
  "legal blog",
  "illustrative case studies",
  "legal timelines",
  "complaint systems",
  "access to justice",
  "legal aid information",
  "official sources legal",
  "verify local law",
  "consult a lawyer",
  "2026 legal guides",
];

const COUNTRY_KEYWORD_SUFFIXES: string[] = [
  "legal system overview",
  "civil law basics",
  "criminal law basics",
  "courts and procedure",
  "police and complaints",
  "tenant and housing law",
  "employment law overview",
  "consumer rights",
  "constitutional rights overview",
  "legal sources and portals",
  "emergency contacts legal",
  "know your rights",
  "legal terminology",
  "statutes and regulations",
  "legal timelines",
  "civil dispute resolution",
  "legal research guide",
];

export function getCountryKeywords(countryName: string): string[] {
  const base = countryName.toLowerCase();
  return COUNTRY_KEYWORD_SUFFIXES.map((suffix) => `${base} ${suffix}`);
}

export const BLOG_KEYWORDS: string[] = [
  "legal blog",
  "rights and policy",
  "how to read a statute",
  "consumer tools EU",
  "remote work legal basics",
  "cross-border employment",
  "legal literacy",
  "informational articles law",
  "legal commentary",
  "legal updates 2026",
  "civic legal education",
  "legal process writing",
  "plain language law",
  "legal disclaimers",
  "verify official guidance",
  "legal methodology",
  "researching regulations",
  "legal terminology explained",
  "court procedure articles",
  "rights explainers",
  "legal hub articles",
];

export const PROCESS_KEYWORDS: string[] = [
  "how to file a police report",
  "police complaint checklist",
  "bail hearing basics",
  "criminal bail process",
  "civil lawsuit filing",
  "court case stages",
  "complaint system guide",
  "legal process steps",
  "numbered legal checklist",
  "civil procedure overview",
  "criminal procedure overview",
  "evidence collection basics",
  "court documents basics",
  "legal deadlines",
  "legal representation basics",
  "small claims orientation",
  "mediation vs litigation",
  "administrative complaints",
  "regulatory complaints",
  "ombudsman process",
  "legal timelines",
  "court etiquette",
  "hearing preparation",
  "legal fees overview",
  "legal aid eligibility",
  "rights during investigation",
  "rights at trial overview",
];

export const ABOUT_KEYWORDS: string[] = [
  "about global rights legal knowledge hub",
  "legal information website",
  "rights education platform",
  "free legal orientation",
  "legal guides online",
  "trusted legal information",
  "legal process explained",
  "legal resource center",
  "legal knowledge base",
  "legal FAQ hub",
];

export const FAQ_KEYWORDS: string[] = [
  "legal FAQ",
  "frequently asked questions law",
  "rights questions answered",
  "common legal questions",
  "legal guidance informational",
  "legal facts verified",
  "legal myths debunked",
  "tenant FAQ",
  "workplace FAQ",
  "immigration forms FAQ",
  "evidence FAQ",
];

export const RIGHTS_KEYWORDS: string[] = [
  "know your rights",
  "civil rights",
  "workplace rights",
  "tenant rights",
  "consumer rights",
  "arrest and detention rights",
  "student rights",
  "immigration rights overview",
  "legal protections",
  "fair process rights",
  "appeal rights overview",
  "discrimination law basics",
];

export const CASES_KEYWORDS: string[] = [
  "illustrative legal scenario",
  "legal case study educational",
  "hypothetical legal timeline",
  "legal process example",
  "contract dispute illustration",
  "tenant deposit illustration",
  "arrest timeline illustration",
  "legal lessons learned",
  "informational case narrative",
];

export function mergeKeywords(
  ...keywordSets: (string[] | undefined)[]
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const set of keywordSets) {
    if (!set) continue;
    for (const kw of set) {
      const lower = kw.toLowerCase().trim();
      if (lower && !seen.has(lower)) {
        seen.add(lower);
        result.push(lower);
      }
    }
  }
  return result.slice(0, 150);
}
