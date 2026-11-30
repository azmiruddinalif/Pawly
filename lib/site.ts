import type { Metadata } from "next";
import type { Dictionary } from "@/lib/copy";
import { getContent } from "@/lib/content";

/** Site copy, with dashboard edits applied. */
export async function site(): Promise<Dictionary> {
  return getContent();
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
