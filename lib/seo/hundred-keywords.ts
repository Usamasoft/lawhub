/**
 * Builds exactly 100 unique, site-relevant meta keywords per URL.
 * Uses hub-branded stems plus permutations of the page title, slug, and category.
 */

export type KeywordPageKind =
  | "home"
  | "blog-index"
  | "country"
  | "rights"
  | "cases"
  | "process"
  | "blog-post"
  | "faq"
  | "legal"
  | "not-found";

const HUB = "global rights legal knowledge hub";

const STEMS: string[] = [
  "know your rights",
  "legal information",
  "legal orientation",
  "civil procedure basics",
  "criminal procedure basics",
  "legal research",
  "statutory interpretation",
  "legal glossary",
  "legal disclaimer",
  "informational legal content",
  "tenant rights overview",
  "employee rights overview",
  "consumer protection law",
  "arrest rights overview",
  "police complaint process",
  "court process guide",
  "civil lawsuit filing",
  "bail process overview",
  "legal FAQ",
  "legal blog",
  "country legal hub",
  "cross border legal basics",
  "evidence basics",
  "workplace complaints",
  "housing law basics",
  "immigration rights overview",
  "student rights overview",
  "contract dispute basics",
  "illustrative legal scenario",
  "legal timelines",
  "access to justice",
  "verify local law",
  "consult qualified counsel",
  "official legal sources",
  "legal literacy 2026",
  "plain language law",
  "rights by jurisdiction",
  "legal process checklist",
  "administrative complaints",
  "small claims orientation",
  "mediation vs litigation",
  "constitutional law primer",
  "human rights law introduction",
  "legal writing for non lawyers",
  "reading court decisions",
  "legal citations basics",
  "legal ethics overview",
  "data protection law basics",
  "consumer refund rights",
  "lease agreement basics",
  "notice periods housing",
  "wrongful termination basics",
  "workplace discrimination filing",
  "union rights overview",
  "arrest warrant basics",
  "search and seizure primer",
  "right to silence overview",
  "right to counsel overview",
  "pre trial detention basics",
  "sentencing overview",
  "appeals process overview",
  "class action basics",
  "statute of limitations primer",
  "jurisdiction basics",
  "venue basics",
  "burden of proof civil",
  "burden of proof criminal",
  "standard of proof overview",
  "discovery process civil",
  "motion practice basics",
  "trial procedure overview",
  "jury trial basics",
  "bench trial basics",
  "legal aid eligibility",
  "pro se representation risks",
  "legal second opinions",
  "document retention legal",
  "notarization basics",
  "power of attorney basics",
  "will and estate primer",
  "family law orientation",
  "child custody basics",
  "domestic violence resources law",
  "restraining order basics",
  "intellectual property primer",
  "trademark basics",
  "copyright basics",
  "privacy law consumer",
  "cybercrime reporting basics",
  "fraud complaint basics",
  "identity theft legal steps",
  "debt collection rights",
  "bankruptcy orientation",
  "tax dispute basics",
  "regulatory enforcement basics",
  "freedom of information requests",
  "whistleblower protections overview",
  "environmental law citizen",
  "zoning law basics",
  "landlord tenant dispute",
  "security deposit disputes",
  "habitability standards",
  "eviction defense orientation",
  "immigration forms overview",
  "visa terminology not advice",
  "asylum process orientation",
  "refugee protection overview",
  "permanent residence orientation",
  "citizenship test orientation",
  "cross border remote work law",
  "digital nomad law issues",
  "employment contract review basics",
  "non compete basics",
  "severance agreement basics",
  "workplace safety reporting",
  "minimum wage law overview",
  "overtime pay law overview",
  "harassment complaint process",
  "retaliation protections overview",
  "public accommodation law",
  "education law disability accommodations",
  "student discipline due process",
  "campus speech law basics",
  "open records law basics",
  "sunshine laws overview",
  "election law voter basics",
  "immigration court orientation",
  "deportation defense orientation",
  "bond hearing orientation",
  "humanitarian parole basics",
  "travel ban legal updates",
  "sanctions law citizen primer",
  "export control law citizen",
  "antitrust law consumer",
  "product liability basics",
  "medical malpractice orientation",
  "personal injury claim basics",
  "insurance claim dispute basics",
  "construction law homeowner",
  "real estate closing basics",
  "title dispute basics",
  "neighbor dispute law",
  "noise ordinance basics",
  "animal control law basics",
  "traffic court basics",
  "dui process orientation",
  "juvenile court basics",
  "probation basics",
  "parole basics",
  "record expungement orientation",
  "victims rights overview",
  "restitution basics",
  "classroom legal methodology",
];

const KIND_LABEL: Record<KeywordPageKind, string> = {
  home: "home legal hub",
  "blog-index": "legal blog index",
  country: "country legal guide",
  rights: "rights explainer",
  cases: "legal case study",
  process: "legal process guide",
  "blog-post": "legal article",
  faq: "legal faq page",
  legal: "legal policy page",
  "not-found": "missing page recovery",
};

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .split(/\W+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 2 && t.length < 40);
}

export function buildOneHundredKeywords(opts: {
  kind: KeywordPageKind;
  title: string;
  slug?: string;
  displayName?: string;
  countries?: string[];
}): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const push = (k: string) => {
    const x = k.toLowerCase().replace(/\s+/g, " ").trim();
    if (x.length < 3 || x.length > 120) return;
    if (seen.has(x)) return;
    seen.add(x);
    out.push(x);
  };

  const titleTok = tokenize(opts.title);
  const slugTok = opts.slug ? tokenize(opts.slug.replace(/-/g, " ")) : [];
  const displayTok = opts.displayName ? tokenize(opts.displayName) : [];
  const countryTok = (opts.countries ?? []).flatMap((c) => tokenize(c));

  for (const s of STEMS) {
    push(s);
    push(`${s} ${HUB}`);
    push(`${KIND_LABEL[opts.kind]} ${s}`);
  }

  for (const t of titleTok.slice(0, 12)) {
    push(`${t} legal guide`);
    push(`${t} rights information`);
    push(`${t} ${HUB}`);
  }

  for (const t of slugTok.slice(0, 8)) {
    push(`${t} law overview`);
    push(`${t} legal process`);
  }

  for (const t of displayTok.slice(0, 8)) {
    push(`${t} legal system`);
    push(`${t} laws explained`);
  }

  for (const t of countryTok.slice(0, 10)) {
    push(`${t} legal rights`);
    push(`${t} court system basics`);
  }

  let n = 0;
  while (out.length < 100) {
    const a = STEMS[n % STEMS.length]!;
    const b = titleTok[n % Math.max(titleTok.length, 1)] || KIND_LABEL[opts.kind];
    const c = slugTok[n % Math.max(slugTok.length, 1)] || "legal";
    push(`${a} ${b}`);
    push(`${b} ${c} orientation`);
    push(`${c} ${a} hub`);
    n++;
    if (n > 400) break;
  }

  return out.slice(0, 100);
}
