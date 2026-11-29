import { isCta, recordClick } from "@/lib/analytics";

/** Records one click on a download CTA. Body: { id: "get-app" | "app-store" | "google-play", path }. */
export async function POST(request: Request) {
  const text = await request.text();
  if (text.length > 512) return new Response(null, { status: 413 });
  let data: { id?: unknown; path?: unknown };
  try {
    data = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!isCta(data.id)) return new Response(null, { status: 400 });
  await recordClick(data.id, typeof data.path === "string" ? data.path : "/");
  return new Response(null, { status: 204 });
}
