import {
  getBlogPost,
  getCase,
  getFaqPage,
  getProcess,
  getRights,
} from "@/lib/content/loaders";

export type RelatedItem = { href: string; label: string };

export function resolveRelatedLinks(input: {
  relatedRights?: string[];
  relatedCases?: string[];
  relatedProcess?: string[];
  relatedBlog?: string[];
  relatedFaq?: string[];
}): RelatedItem[] {
  const items: RelatedItem[] = [];
  for (const slug of input.relatedRights ?? []) {
    const r = getRights(slug);
    if (r) items.push({ href: `/rights/${slug}`, label: r.title });
  }
  for (const slug of input.relatedCases ?? []) {
    const r = getCase(slug);
    if (r) items.push({ href: `/cases/${slug}`, label: r.title });
  }
  for (const slug of input.relatedProcess ?? []) {
    const r = getProcess(slug);
    if (r) items.push({ href: `/process/${slug}`, label: r.title });
  }
  for (const slug of input.relatedBlog ?? []) {
    const r = getBlogPost(slug);
    if (r) items.push({ href: `/blog/${slug}`, label: r.title });
  }
  for (const slug of input.relatedFaq ?? []) {
    const r = getFaqPage(slug);
    if (r) items.push({ href: `/faq/${slug}`, label: r.title });
  }
  return items;
}
