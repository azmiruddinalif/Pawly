import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import en, { type Dictionary } from "@/lib/copy";
import { isBlockId, type BlockId } from "@/lib/blocks";
import { readJson } from "@/lib/server/storage";

/** Text overrides saved from the admin dashboard, keyed by dotted path (e.g. "home.hero.title"). */
export type Overrides = Record<string, string>;

export const CONTENT_FILE = "content.json";
export const CONTENT_TAG = "content";

/** Sections shown in the dashboard, in order, with a friendly name. */
export const SECTIONS = [
  { key: "home", label: "Home page", hint: "Hero, steps, feature sections, stats, vets, FAQ intro, call to action" },
  { key: "features", label: "Features page", hint: "Hero and feature groups" },
  { key: "pets", label: "Pets page", hint: "Hero and species copy" },
  { key: "species", label: "Species", hint: "Names, blurbs and points for each kind of pet" },
  { key: "stories", label: "Stories page", hint: "User stories and Pawly Vet stories" },
  { key: "screensPage", label: "App screens page", hint: "Hero and flow titles" },
  { key: "vetsPage", label: "For vets page", hint: "Hero, the two apps, what vets can do, web panel, scheduling, profile, clinics" },
  { key: "pricing", label: "Pricing page", hint: "Plans, prices, features and note" },
  { key: "faq", label: "FAQ", hint: "Questions and answers used on home and pricing" },
  { key: "demo", label: "Live demo", hint: "Demo box copy and flow names" },
  { key: "vetDemo", label: "Pawly Vet demo", hint: "Vet demo box copy" },
  { key: "nav", label: "Navigation", hint: "Header menu labels" },
  { key: "common", label: "Buttons and labels", hint: "Shared button text" },
  { key: "footer", label: "Footer", hint: "Tagline, link labels, disclaimer" },
  { key: "chat", label: "Chat assistant", hint: "Greeting, suggested questions, answers and button labels of the site chat" },
  { key: "meta", label: "SEO", hint: "Page titles, descriptions and keywords" },
  { key: "notFound", label: "404 page", hint: "Not found message, search and popular pages" },
] as const satisfies readonly { key: keyof Dictionary; label: string; hint: string }[];

export type SectionKey = (typeof SECTIONS)[number]["key"];

export const isSection = (s: string): s is SectionKey => SECTIONS.some((x) => x.key === s);

/** Paths that hold app screen ids, not visible copy. Editing them would break links. */
const LOCKED = [
  /(^|\.)screen$/,
  /\.screens\.\d+$/,
  // Small "eyebrow" labels were removed from the site design. Only these still show:
  // the hero badge, the "Live demo" labels and the vet web panel button.
  /^(?!home\.hero\.|demo\.|vetDemo\.|vetsPage\.admin\.).*\.eyebrow$/,
];

export type Field = { path: string; value: string; original: string };

/** Every editable string in a section, in document order. */
export function sectionFields(section: SectionKey, overrides: Overrides): Field[] {
  const out: Field[] = [];
  const walk = (node: unknown, p: string) => {
    if (typeof node === "string") {
      if (!LOCKED.some((re) => re.test(p))) out.push({ path: p, original: node, value: overrides[p] ?? node });
    } else if (Array.isArray(node)) {
      node.forEach((v, i) => walk(v, `${p}.${i}`));
    } else if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node)) walk(v, `${p}.${k}`);
    }
  };
  walk(en[section], section);
  return out;
}

/** The default text at a path, or undefined if the path is not an editable string. */
export function originalAt(p: string): string | undefined {
  if (LOCKED.some((re) => re.test(p))) return undefined;
  let node: unknown = en;
  for (const k of p.split(".")) {
    if (node == null || typeof node !== "object") return undefined;
    node = (node as Record<string, unknown>)[k];
  }
  return typeof node === "string" ? node : undefined;
}

function applyOverrides(base: Dictionary, overrides: Overrides): Dictionary {
  const out = structuredClone(base);
  for (const [p, value] of Object.entries(overrides)) {
    if (typeof value !== "string" || originalAt(p) === undefined) continue;
    const keys = p.split(".");
    let node = out as unknown as Record<string, unknown>;
    for (const k of keys.slice(0, -1)) node = node[k] as Record<string, unknown>;
    node[keys[keys.length - 1]] = value;
  }
  return out;
}

export async function readOverrides(): Promise<Overrides> {
  return readJson<Overrides>(CONTENT_FILE, {});
}

/** Site copy with the dashboard's edits applied. Cached until an edit calls updateTag("content"). */
export async function getContent(): Promise<Dictionary> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return applyOverrides(en, await readOverrides());
}

export const HIDDEN_FILE = "hidden.json";

export async function readHidden(): Promise<BlockId[]> {
  const list = await readJson<string[]>(HIDDEN_FILE, []);
  return Array.isArray(list) ? list.filter(isBlockId) : [];
}

/** Page sections hidden from the dashboard. Shares the "content" cache tag. */
export async function getHiddenBlocks(): Promise<BlockId[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return readHidden();
}
