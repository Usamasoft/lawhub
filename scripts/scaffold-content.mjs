import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);

const type = args.type || "rights";
const count = Math.max(1, parseInt(String(args.count || "5"), 10) || 5);

const subdirs = {
  rights: "rights",
  countries: "countries",
  cases: "cases",
  process: "process",
  blog: "blog",
  faq: "faq",
};

const dirName = subdirs[type];
if (!dirName) {
  console.error("Unknown type. Use: rights, countries, cases, process, blog, faq");
  process.exit(1);
}

const target = path.join(contentDir, dirName);
if (!fs.existsSync(target)) fs.mkdirSync(target, { recursive: true });

const prefix =
  type === "rights"
    ? "rights-stub"
    : type === "cases"
      ? "case-stub"
      : type === "process"
        ? "process-stub"
        : type === "blog"
          ? "blog-stub"
          : type === "faq"
            ? "faq-stub"
            : "country-stub";

let created = 0;
for (let i = 1; i <= count; i++) {
  const slug = `${prefix}-${Date.now()}-${i}`;
  const file = path.join(target, `${slug}.json`);
  if (fs.existsSync(file)) continue;

  const base = {
    slug,
    title: `Draft ${type} ${i}`,
    description: `Placeholder entry for ${type} — replace before publishing.`,
    status: "draft",
    datePublished: new Date().toISOString().split("T")[0],
    dateModified: new Date().toISOString().split("T")[0],
  };

  let body;
  if (type === "rights") {
    body = {
      ...base,
      whatAreYourRights: "",
      whatToDoSteps: [],
      commonMistakes: [],
      scenarios: [],
      faqs: [],
    };
  } else if (type === "countries") {
    body = {
      ...base,
      displayName: "Draft Country",
      legalSystemOverview: "",
      constitutionalRightsSummary: "",
      criminalLawBasics: "",
      civilLawBasics: "",
      policeArrestProcedures: "",
      courtSystem: "",
      emergencyLegalRights: "",
      faqs: [],
    };
  } else if (type === "cases") {
    body = {
      ...base,
      isIllustrative: true,
      background: "",
      timelineSteps: [],
      courtDecision: "",
      outcome: "",
      lessonLearned: "",
    };
  } else if (type === "process") {
    body = {
      ...base,
      intro: "",
      steps: [],
      faqs: [],
    };
  } else if (type === "blog") {
    body = {
      ...base,
      excerpt: "",
      bodyMarkdown: "",
    };
  } else {
    body = {
      ...base,
      topicSummary: "",
      faqs: [],
    };
  }

  fs.writeFileSync(file, JSON.stringify(body, null, 2), "utf8");
  created++;
}

console.log(`scaffold: created ${created} draft JSON files in content/${dirName}`);
