"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, endSession, requireAdmin, startSession } from "@/lib/auth";
import { isBlockId } from "@/lib/blocks";
import { CONTENT_FILE, CONTENT_TAG, HIDDEN_FILE, isSection, sectionFields, type Overrides } from "@/lib/content";
import { updateJson } from "@/lib/server/storage";

export type FormState = { error?: string; ok?: string };

// Simple in-memory brake on password guessing: 5 failures per IP locks for 10 minutes.
const failures = new Map<string, { n: number; until: number }>();

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const f = failures.get(ip);
  if (f && f.until > Date.now()) return { error: "Too many attempts. Try again in a few minutes." };

  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");
  if (!checkCredentials(email, password)) {
    const n = (f && f.until > Date.now() - 10 * 60_000 ? f.n : 0) + 1;
    failures.set(ip, { n, until: n >= 5 ? Date.now() + 10 * 60_000 : 0 });
    return { error: "Email or password is incorrect." };
  }
  failures.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveSection(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const section = String(form.get("__section") ?? "");
  if (!isSection(section)) return { error: "Unknown section." };

  const fields = sectionFields(section, {});
  let changed = 0;
  await updateJson<Overrides>(CONTENT_FILE, {}, (current) => {
    const next = { ...current };
    for (const { path, original } of fields) {
      const raw = form.get(path);
      if (typeof raw !== "string") continue;
      const value = raw.replace(/\r\n/g, "\n").slice(0, 5000);
      const before = next[path] ?? original;
      if (value === original || value.trim() === "") delete next[path];
      else next[path] = value;
      if ((next[path] ?? original) !== before) changed++;
    }
    return next;
  });
  updateTag(CONTENT_TAG);
  redirect(`/admin/content/${section}?saved=${changed}`);
}

export async function resetSection(form: FormData) {
  await requireAdmin();
  const section = String(form.get("__section") ?? "");
  if (!isSection(section)) return;
  await updateJson<Overrides>(CONTENT_FILE, {}, (current) =>
    Object.fromEntries(Object.entries(current).filter(([k]) => !k.startsWith(`${section}.`))),
  );
  updateTag(CONTENT_TAG);
  redirect(`/admin/content/${section}?reset=1`);
}

/** Show or hide one page section on the live site. */
export async function setBlockVisible(id: string, visible: boolean): Promise<FormState> {
  await requireAdmin();
  if (!isBlockId(id)) return { error: "Unknown section." };
  await updateJson<string[]>(HIDDEN_FILE, [], (list) => {
    const rest = (Array.isArray(list) ? list : []).filter((x) => x !== id);
    return visible ? rest : [...rest, id];
  });
  updateTag(CONTENT_TAG);
  return { ok: visible ? "Shown" : "Hidden" };
}
