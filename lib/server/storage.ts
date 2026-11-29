import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Tiny JSON file store for the admin dashboard (content overrides and click counts).
 * Files live in PAWLY_DATA_DIR, or ./data by default. This needs a server with a
 * writable, persistent disk (`next start` on a VPS or container). On serverless hosts
 * the filesystem is read-only or wiped between requests, so swap this for a database.
 */
// Runtime data, not source: keep it out of output file tracing.
const DATA_DIR = process.env.PAWLY_DATA_DIR ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "data");
const fileIn = (file: string) => path.join(/*turbopackIgnore: true*/ DATA_DIR, file);

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(/*turbopackIgnore: true*/ fileIn(file), "utf8")) as T;
  } catch {
    return fallback;
  }
}

// Serialize writes per file so concurrent updates never interleave.
const queues = new Map<string, Promise<unknown>>();

export function updateJson<T>(file: string, fallback: T, change: (current: T) => T): Promise<T> {
  const prev = queues.get(file) ?? Promise.resolve();
  const next = prev
    .catch(() => undefined)
    .then(async () => {
      const current = await readJson<T>(file, fallback);
      const value = change(current);
      await mkdir(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
      const target = fileIn(file);
      const tmp = `${target}.${process.pid}.tmp`;
      await writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
      await rename(tmp, target);
      return value;
    });
  queues.set(file, next);
  return next;
}
