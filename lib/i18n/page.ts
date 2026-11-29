import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import type { Dictionary, Locale } from "./index";

/** Copy (with dashboard edits applied) and locale for a page. */
export async function site(): Promise<{ lang: Locale; dict: Dictionary }> {
  return { lang: "en", dict: await getContent() };
}

type PageKey = keyof Dictionary["meta"]["descriptions"];

/** Per-page metadata: title, description, canonical URL and social cards. */
export async function pageMetadata(key: PageKey, path: string): Promise<Metadata> {
  const d = await getContent();
  const title = d.meta.titles[key];
  const description = d.meta.descriptions[key];
  const fullTitle = key === "home" ? title : `${title} | Pawly`;
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // Page-level openGraph replaces the root one, so repeat the shared fields.
    openGraph: { title: fullTitle, description, url: path, type: "website", siteName: "Pawly", locale: "en_US" },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
