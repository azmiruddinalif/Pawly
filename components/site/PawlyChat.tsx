"use client";

import { ArrowRight, ArrowUp, Maximize2, MessageCircle, PawPrint, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Dictionary } from "@/lib/copy";
import "./chat.css";

type Copy = Dictionary["chat"];
type LinkKey = keyof Copy["links"];
type Msg = { id: number; from: "bot" | "user"; text: string; links?: LinkKey[]; chips?: boolean };
type Rect = { x: number; y: number; w: number; h: number };
type Edge = "nw" | "ne" | "sw" | "se";

const HREF: Record<LinkKey, string> = { demo: "/demo", pricing: "/pricing", vets: "/vets", pets: "/pets", getApp: "/#get" };
const STORE = "pawly-chat-rect";
const MIN_W = 320;
const MIN_H = 400;
const PHONE = 640; // below this width the chat opens full screen, like an app
const GAP = 12;

const STOP = new Set("a an the is are do does i my me you your it can to of for and or with on in how what which who will be".split(" "));
const words = (s: string) => s.toLowerCase().match(/[a-z]+/g)?.filter((w) => !STOP.has(w)) ?? [];

/** Simple on-device answers: a few intents, then the best-matching FAQ entry. */
function reply(text: string, copy: Copy, faq: Dictionary["faq"], species: string[]): Omit<Msg, "id" | "from"> {
  const q = text.toLowerCase();
  const has = (...k: string[]) => k.some((w) => q.includes(w));
  if (/^\s*(hi|hello|hey|salam|assalamu)/.test(q)) return { text: copy.hello, chips: true };
  if (has("thank")) return { text: copy.thanks };
  if (has("demo", "try", "test", "preview")) return { text: copy.demo, links: ["demo"] };
  if (has("price", "pricing", "cost", "plan", "free", "pay for", "subscription")) return { text: copy.pricing, links: ["pricing"] };
  if (has("download", "install", "app store", "google play", "android", "iphone", "ios")) return { text: copy.download, links: ["getApp"] };
  if (has("pets", "species", "dog", "cat", "bird", "rabbit", "fish", "turtle", "hamster", "support"))
    return { text: `${copy.pets} ${species.join(", ")}.`, links: ["pets"] };
  if (has("pawly vet", "vet app", "for vets", "clinic", "i am a vet", "i'm a vet")) return { text: copy.vets, links: ["vets"] };

  // Score FAQ entries by shared words (questions count double).
  const qw = new Set(words(text));
  let best = { score: 0, a: "" };
  for (const f of faq) {
    const score = words(f.q).filter((w) => qw.has(w)).length * 2 + words(f.a).filter((w) => qw.has(w)).length;
    if (score > best.score) best = { score, a: f.a };
  }
  if (best.score >= 2) return { text: best.a };
  return { text: copy.fallback, chips: true, links: ["demo", "pricing"] };
}

const clampRect = (r: Rect): Rect => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(Math.max(r.w, MIN_W), vw - GAP * 2);
  const h = Math.min(Math.max(r.h, MIN_H), vh - GAP * 2);
  return { w, h, x: Math.min(Math.max(r.x, GAP), vw - w - GAP), y: Math.min(Math.max(r.y, GAP), vh - h - GAP) };
};
const defaultRect = (): Rect => {
  const w = 384;
  const h = Math.min(580, window.innerHeight - 140);
  return clampRect({ w, h, x: window.innerWidth - w - 24, y: window.innerHeight - h - 104 });
};

export default function PawlyChat({ copy, faq, species }: { copy: Copy; faq: Dictionary["faq"]; species: string[] }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: copy.greeting, chips: true }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [rect, setRect] = useState<Rect | null>(null);
  const [vh, setVh] = useState<number | null>(null); // phones: visible height (shrinks with the keyboard)
  const [phone, setPhone] = useState(false);
  const idRef = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ kind: "move" | Edge; px: number; py: number; start: Rect } | null>(null);

  // Place the window once it opens: the saved spot (kept on screen) or bottom right.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      setPhone(window.innerWidth < PHONE);
      setRect((r) => {
        if (r) return clampRect(r);
        try {
          const saved = JSON.parse(localStorage.getItem(STORE) ?? "null") as Rect | null;
          if (saved && [saved.x, saved.y, saved.w, saved.h].every(Number.isFinite)) return clampRect(saved);
        } catch {
          /* storage unavailable: use the default */
        }
        return defaultRect();
      });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  // Remember where the window was left (per browser, best effort).
  useEffect(() => {
    if (!rect) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(rect));
    } catch {
      /* ignore */
    }
  }, [rect]);

  // Focus the input once the window is on screen; Escape closes and returns focus to the launcher.
  const shown = open && rect !== null;
  useEffect(() => {
    if (!shown) return;
    // On phones, show the conversation first instead of popping the keyboard over it.
    if (window.innerWidth >= PHONE) inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown]);

  // Phones: the chat covers the screen, so pin the page behind it where it is and
  // track the visible height so the input stays above the on-screen keyboard.
  useEffect(() => {
    if (!shown || !phone) return;
    const body = document.body;
    const y = window.scrollY;
    const prev = { position: body.style.position, top: body.style.top, width: body.style.width };
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.width = "100%";
    const vv = window.visualViewport;
    const fit = () => setVh(vv ? Math.round(vv.height) : null);
    fit();
    vv?.addEventListener("resize", fit);
    return () => {
      vv?.removeEventListener("resize", fit);
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [shown, phone]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const ask = useCallback(
    (text: string) => {
      const t = text.trim();
      if (!t || typing) return;
      setMsgs((m) => [...m, { id: idRef.current++, from: "user", text: t }]);
      setInput("");
      setTyping(true);
      const answer = reply(t, copy, faq, species);
      window.setTimeout(() => {
        setMsgs((m) => [...m, { id: idRef.current++, from: "bot", ...answer }]);
        setTyping(false);
      }, 450 + Math.min(900, answer.text.length * 8));
    },
    [copy, faq, species, typing],
  );

  // ---- Dragging and resizing (pointer events, captured on the handle) ----
  // Every handle marks what it does with data-drag ("move" or a corner).
  const startDrag = (e: ReactPointerEvent<HTMLElement>) => {
    const kind = e.currentTarget.dataset.drag as "move" | Edge | undefined;
    if (!kind || e.button !== 0 || !rect) return;
    if (kind === "move" && (e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind, px: e.clientX, py: e.clientY, start: rect };
  };
  const onDrag = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    const s = d.start;
    if (d.kind === "move") {
      setRect(clampRect({ ...s, x: s.x + dx, y: s.y + dy }));
      return;
    }
    let { x, y, w, h } = s;
    if (d.kind.includes("e")) w = s.w + dx;
    if (d.kind.includes("s")) h = s.h + dy;
    if (d.kind.includes("w")) {
      w = Math.max(MIN_W, s.w - dx);
      x = s.x + (s.w - w);
    }
    if (d.kind.includes("n")) {
      h = Math.max(MIN_H, s.h - dy);
      y = s.y + (s.h - h);
    }
    setRect(clampRect({ x, y, w, h }));
  };
  const endDrag = () => {
    drag.current = null;
  };

  const style = !rect
    ? undefined
    : phone
      ? vh
        ? { height: vh }
        : undefined
      : { left: rect.x, top: rect.y, width: rect.w, height: rect.h };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className={`chat-launcher ${open ? "is-open" : ""}`}
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
        aria-controls="pawly-chat"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="chat-launcher-icon is-chat" aria-hidden="true">
          <MessageCircle size={24} strokeWidth={2.2} />
          <PawPrint className="chat-launcher-paw" size={11} strokeWidth={2.6} />
        </span>
        <span className="chat-launcher-icon is-close" aria-hidden="true">
          <X size={24} strokeWidth={2.4} />
        </span>
      </button>

      {open && rect ? (
        <section
          id="pawly-chat"
          className={`chat ${phone ? "is-full" : ""}`}
          style={style}
          role="dialog"
          aria-modal={phone}
          aria-labelledby="pawly-chat-title"
          onPointerMove={onDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <header
            className="chat-head"
            data-drag={phone ? undefined : "move"}
            onPointerDown={phone ? undefined : startDrag}
            title={phone ? undefined : copy.move}
          >
            <span className="chat-avatar" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG icon */}
              <img src="/brand/pawly-icon.svg" alt="" width={40} height={40} />
            </span>
            <span className="chat-who">
              <b id="pawly-chat-title">{copy.title}</b>
              <small>
                <span className="chat-online" aria-hidden="true" />
                {copy.status}
              </small>
            </span>
            {!phone ? (
              <button type="button" className="chat-icon-btn" aria-label={copy.reset} title={copy.reset} onClick={() => setRect(defaultRect())}>
                <Maximize2 size={15} aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="button"
              className="chat-icon-btn"
              aria-label={copy.close}
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus({ preventScroll: true });
              }}
            >
              <X size={17} aria-hidden="true" />
            </button>
          </header>

          <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
            {msgs.map((m, i) => (
              <div key={m.id} className={`chat-row is-${m.from}`}>
                <p className="chat-bubble">{m.text}</p>
                {m.links?.length ? (
                  <div className="chat-links">
                    {m.links.map((k) => (
                      <Link key={k} href={HREF[k]} className="chat-link" onClick={() => k !== "getApp" && setOpen(false)}>
                        {copy.links[k]} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : null}
                {m.chips && i === msgs.length - 1 && !typing ? (
                  <div className="chat-chips">
                    {copy.suggestions.map((s) => (
                      <button key={s} type="button" className="chat-chip" onClick={() => ask(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {typing ? (
              <div className="chat-row is-bot">
                <p className="chat-bubble chat-typing" aria-label="…">
                  <span />
                  <span />
                  <span />
                </p>
              </div>
            ) : null}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label htmlFor="pawly-chat-input" className="sr-only">
              {copy.placeholder}
            </label>
            <input
              id="pawly-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              autoComplete="off"
              maxLength={300}
            />
            <button type="submit" className="chat-send" aria-label={copy.send} disabled={!input.trim() || typing}>
              <ArrowUp size={18} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </form>
          <p className="chat-note">{copy.note}</p>

          {!phone
            ? (["nw", "ne", "sw", "se"] as const).map((edge) => (
                <span key={edge} className={`chat-resize is-${edge}`} data-drag={edge} onPointerDown={startDrag} title={copy.resize} aria-hidden="true" />
              ))
            : null}
        </section>
      ) : null}
    </>
  );
}
