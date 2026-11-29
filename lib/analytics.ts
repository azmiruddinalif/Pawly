import "server-only";
import { readJson, updateJson } from "@/lib/server/storage";

/** Download call-to-action buttons we count. */
export const CTA = {
  "get-app": "Get the app",
  "app-store": "App Store",
  "google-play": "Google Play",
} as const;

export type CtaId = keyof typeof CTA;

export const isCta = (s: unknown): s is CtaId => typeof s === "string" && s in CTA;

type Counts = Partial<Record<CtaId, number>>;

export type Analytics = {
  totals: Counts;
  byDay: Record<string, Counts>;
  byPage: Record<string, Counts>;
  recent: { id: CtaId; path: string; at: string }[];
};

const FILE = "analytics.json";
const EMPTY: Analytics = { totals: {}, byDay: {}, byPage: {}, recent: [] };

const bump = (c: Counts | undefined, id: CtaId): Counts => ({ ...c, [id]: (c?.[id] ?? 0) + 1 });

export function recordClick(id: CtaId, rawPath: string) {
  const path = rawPath.startsWith("/") ? rawPath.split(/[?#]/)[0].slice(0, 80) : "/";
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  return updateJson<Analytics>(FILE, EMPTY, (a) => {
    // Keep 120 days of daily counts.
    const days = Object.keys(a.byDay).sort();
    const byDay = { ...a.byDay, [day]: bump(a.byDay[day], id) };
    for (const d of days.slice(0, Math.max(0, days.length - 119))) delete byDay[d];
    return {
      totals: bump(a.totals, id),
      byDay,
      byPage: { ...a.byPage, [path]: bump(a.byPage[path], id) },
      recent: [{ id, path, at: now.toISOString() }, ...a.recent].slice(0, 30),
    };
  });
}

export function readAnalytics() {
  return readJson<Analytics>(FILE, EMPTY);
}
