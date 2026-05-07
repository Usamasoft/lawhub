import { z } from "zod";

export const statusSchema = z.enum(["published", "draft"]);

export const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const baseSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  status: statusSchema,
  datePublished: z.string(),
  dateModified: z.string(),
  lastReviewed: z.string().optional(),
  heroTitle: z.string().optional(),
  relatedRights: z.array(z.string()).optional(),
  relatedCases: z.array(z.string()).optional(),
  relatedProcess: z.array(z.string()).optional(),
  relatedBlog: z.array(z.string()).optional(),
  relatedFaq: z.array(z.string()).optional(),
});

export const countrySchema = baseSchema.extend({
  displayName: z.string(),
  legalSystemOverview: z.string(),
  constitutionalRightsSummary: z.string(),
  criminalLawBasics: z.string(),
  civilLawBasics: z.string(),
  policeArrestProcedures: z.string(),
  courtSystem: z.string(),
  emergencyLegalRights: z.string(),
  sources: z.array(z.string()).optional(),
  faqs: z.array(faqItemSchema),
});

export const rightsSchema = baseSchema.extend({
  countries: z.array(z.string()).optional(),
  whatAreYourRights: z.string(),
  whatToDoSteps: z.array(z.string()),
  commonMistakes: z.array(z.string()),
  scenarios: z.array(
    z.object({
      title: z.string(),
      story: z.string(),
    }),
  ),
  faqs: z.array(faqItemSchema),
});

export const caseSchema = baseSchema.extend({
  isIllustrative: z.boolean(),
  background: z.string(),
  timelineSteps: z.array(z.string()),
  courtDecision: z.string(),
  outcome: z.string(),
  lessonLearned: z.string(),
  faqs: z.array(faqItemSchema).optional(),
});

export const processSchema = baseSchema.extend({
  intro: z.string(),
  steps: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    }),
  ),
  faqs: z.array(faqItemSchema),
});

export const blogSchema = baseSchema.extend({
  excerpt: z.string(),
  bodyMarkdown: z.string(),
});

export const faqPageSchema = baseSchema.extend({
  topicSummary: z.string(),
  faqs: z.array(faqItemSchema),
});

export type CountryContent = z.infer<typeof countrySchema>;
export type RightsContent = z.infer<typeof rightsSchema>;
export type CaseContent = z.infer<typeof caseSchema>;
export type ProcessContent = z.infer<typeof processSchema>;
export type BlogContent = z.infer<typeof blogSchema>;
export type FaqPageContent = z.infer<typeof faqPageSchema>;
