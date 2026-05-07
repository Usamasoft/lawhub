import type { CountryContent } from "@/lib/content/schemas";

export type HomeCountryTile = {
  slug: string;
  flag: string;
  cardLabel: string;
  cardSub?: string;
};

/** Homepage order: USA, UK, Pakistan, Canada, Australia; Germany uses EU hub content. */
export const HOME_COUNTRY_TILES: HomeCountryTile[] = [
  { slug: "united-states", flag: "🇺🇸", cardLabel: "USA" },
  { slug: "united-kingdom", flag: "🇬🇧", cardLabel: "UK" },
  { slug: "pakistan", flag: "🇵🇰", cardLabel: "Pakistan" },
  { slug: "canada", flag: "🇨🇦", cardLabel: "Canada" },
  { slug: "australia", flag: "🇦🇺", cardLabel: "Australia" },
  {
    slug: "european-union",
    flag: "🇩🇪",
    cardLabel: "Germany",
    cardSub: "EU legal overview",
  },
];

export function mergeCountryTiles(
  tiles: HomeCountryTile[],
  countries: CountryContent[],
): (HomeCountryTile & { description: string; href: string })[] {
  const bySlug = Object.fromEntries(countries.map((c) => [c.slug, c]));
  return tiles
    .map((t) => {
      const c = bySlug[t.slug];
      if (!c) return null;
      return {
        ...t,
        description: c.description,
        href: `/country/${c.slug}`,
      };
    })
    .filter(Boolean) as (HomeCountryTile & { description: string; href: string })[];
}
