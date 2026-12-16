import type { Temple } from "./data/temples";

export function filterTemples(items: readonly Temple[], query: string, region?: string | null): Temple[] {
  const term = query.trim().toLocaleLowerCase();
  return items.filter(temple => {
    const matchesRegion = !region || temple.region === region;
    const matchesSearch = !term || [
      temple.name, temple.place, temple.tagline, temple.category, temple.region,
    ].some(value => value.toLocaleLowerCase().includes(term));
    return matchesRegion && matchesSearch;
  });
}

export function getTempleRegions(items: readonly Temple[]): string[] {
  return [...new Set(items.map(temple => temple.region))];
}
