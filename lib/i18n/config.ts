/** The site is English-only. `lang` is kept as a parameter so copy stays in one dictionary. */
export type Locale = "en";

/** Public URL for a path. */
export function localePath(_lang: Locale, path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}

export function formatNumber(_lang: Locale, n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
