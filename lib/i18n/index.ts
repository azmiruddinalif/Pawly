import en, { type Dictionary } from "./en";

export * from "./config";
export type { Dictionary };

/** All site copy lives in one dictionary (lib/i18n/en.ts). */
export function getDictionary(): Dictionary {
  return en;
}
