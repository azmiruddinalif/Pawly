"use client";

import { ArrowLeft, ChevronLeft, PawPrint, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { SCREENS, isScreen } from "@/components/screens";
import type { Dictionary } from "@/lib/copy";
import { formatNumber } from "@/lib/format";
import { APP_FLOWS } from "./flows";
import IPhone, { SCREEN_W } from "./IPhone";
import Logo from "@/components/site/Logo";
import { useAppNav } from "./useAppNav";

const FIRST = APP_FLOWS[0][0];
const MIN_H = 640; // shortest app height before the phone view scales down instead
const BARE_MAX = 560; // below this width the demo runs full screen, without the phone frame
const BAR_H = 48;

type Size = { w: number; h: number };

/**
 * App screens are designed 844px tall. On a phone the demo fits them to the real screen
 * height, which is often shorter, so content in their fixed-height areas would be cut off
 * with no way to reach it. Mark those clipped areas so CSS lets them scroll, like the app.
 */
function makeClippedAreasScrollable(screen: HTMLElement) {
  let marked = false;
  for (const el of screen.querySelectorAll<HTMLElement>(":scope > *, :scope > * > *")) {
    const cs = getComputedStyle(el);
    if (cs.overflowY !== "hidden" || Number.parseFloat(cs.flexGrow) <= 0) continue;
    if (el.scrollHeight > el.clientHeight + 1) {
      el.setAttribute("data-scroll", "");
      marked = true;
    }
  }
  // Screens without a flexible content area keep their full designed height and scroll as a
  // whole, so bars pinned to the bottom of the screen stay at the bottom.
  if (!marked && screen.scrollHeight > screen.clientHeight + 1) {
    screen.setAttribute("data-natural", "");
    screen.parentElement?.setAttribute("data-scroll", "");
  }
}

export default function DemoApp({
  labels,
  flows,
  titles,
}: {
  labels: Dictionary["demoPage"];
  flows: Dictionary["demo"];
  titles: Dictionary["screens"];
}) {
  const { current, dir, key, canGoBack, jump, back, tap } = useAppNav(FIRST);
  const [size, setSize] = useState<Size | null>(null);
  const router = useRouter();
  const bareRef = useRef<HTMLDivElement>(null);

  // Start on `?s=Screen` when given (e.g. from the screens gallery).
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("s");
    if (s && isScreen(s) && s !== FIRST) jump(s);
  }, [jump]);

  useEffect(() => {
    const measure = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Phones only: after each screen renders, let its clipped content scroll.
  useLayoutEffect(() => {
    const screen = bareRef.current?.querySelector<HTMLElement>(".iphone-anim > div");
    if (screen) makeClippedAreasScrollable(screen);
  }, [key, size]);

  const flowIdx = Math.max(0, APP_FLOWS.findIndex((f) => f.includes(current)));
  const flow = APP_FLOWS[flowIdx];
  const step = flow.indexOf(current);
  const Screen = SCREENS[current];
  const screen = (
    <div key={key} className={`iphone-anim anim-${dir}`} onClick={tap}>
      <Screen />
    </div>
  );

  const exit = () => {
    const sameSite = document.referrer.startsWith(window.location.origin);
    if (sameSite && window.history.length > 1) window.history.back();
    else router.push("/");
  };

  // Until the window is measured (the layout depends on it), show a loading screen. It is also
  // what the server sends, so the page never looks frozen while the demo's code downloads.
  if (!size)
    return (
      <div className="demo-loading" role="status" aria-busy="true">
        <span className="demo-loading-mark" aria-hidden="true">
          <PawPrint size={30} strokeWidth={2} />
        </span>
        <span className="demo-loading-text">{labels.loading}</span>
        <span className="demo-loading-bar" aria-hidden="true" />
      </div>
    );

  // ---- Phones: the app itself, full screen ----
  if (size.w < BARE_MAX) {
    // Fill the full width. Screens are designed 790px tall; let them stretch or shrink to the
    // real screen height, but never squeeze below MIN_H (then scale down a little instead).
    const avail = size.h - BAR_H;
    const scale = Math.min(size.w / SCREEN_W, avail / MIN_H);
    const appH = avail / scale;
    return (
      <div className="demo-bare">
        <div className="demo-bare-bar">
          <span className="demo-brand-sm">
            <Logo height={26} />
          </span>
          <button type="button" className="demo-exit" onClick={exit}>
            <X size={15} aria-hidden="true" /> {labels.exit}
          </button>
        </div>
        <div className="demo-bare-stage">
          <div
            ref={bareRef}
            className="demo-bare-app"
            style={{ width: SCREEN_W * scale, height: avail, "--app-h": `${appH}px` } as CSSProperties}
          >
            <div className="demo-bare-canvas iphone-canvas" style={{ transform: `scale(${scale})`, height: appH }}>
              <div className="iphone-app" style={{ top: 0, height: appH }}>
                {screen}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---- Larger screens: a full-size iPhone in the middle ----
  // Phone outer height is about 2.12 × its width; leave room for the top bar and toolbar.
  const phoneW = size ? Math.round(Math.max(270, Math.min(420, (size.h - 190) / 2.12))) : 360;

  return (
    <div className="demo dark">
      <header className="demo-top">
        <Link href="/" className="brand" aria-label="Pawly">
          <Logo height={32} />
        </Link>
        <span className="demo-live">
          <span className="live-dot" aria-hidden="true" /> {flows.eyebrow}
        </span>
        <div className="demo-top-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={exit}>
            <ArrowLeft size={15} aria-hidden="true" /> {labels.back}
          </button>
          <Link href="/#get" className="btn btn-gold btn-sm demo-get">
            {labels.getApp}
          </Link>
        </div>
      </header>

      <main className="demo-main">
        <aside className="demo-side demo-info" aria-live="polite">
          <h1 className="demo-title">{titles[current]}</h1>
          <p className="demo-step">
            {flows.stepOf.replace("{n}", formatNumber(step + 1)).replace("{total}", formatNumber(flow.length))}
          </p>
          <div className="demo-pips" aria-hidden="true">
            {flow.map((s, i) => (
              <span key={s} className={i <= step ? "on" : ""} />
            ))}
          </div>
          <p className="demo-hint">{labels.hint}</p>
        </aside>

        <div className="demo-stage">
          <div className="demo-glow" aria-hidden="true" />
          <IPhone width={phoneW} live className="iphone-pro">
            {screen}
          </IPhone>
        </div>

        <nav className="demo-side demo-flows" aria-label={labels.jumpTo}>
          <p className="demo-label">{labels.jumpTo}</p>
          {flows.flows.map((label, i) => (
            <button key={label} type="button" aria-current={i === flowIdx ? "true" : undefined} onClick={() => jump(APP_FLOWS[i][0])}>
              <span>{formatNumber(0) + formatNumber(i + 1)}</span>
              {label}
            </button>
          ))}
        </nav>
      </main>

      <div className="demo-toolbar" role="toolbar" aria-label={flows.jumpLabel}>
        <button type="button" onClick={back} disabled={!canGoBack}>
          <ChevronLeft size={16} aria-hidden="true" /> {labels.stepBack}
        </button>
        <button type="button" onClick={() => jump(FIRST)} disabled={current === FIRST && !canGoBack}>
          <RotateCcw size={14} aria-hidden="true" /> {labels.restart}
        </button>
        <label className="demo-select">
          <span className="sr-only">{labels.jumpTo}</span>
          <select value={flowIdx} onChange={(e) => jump(APP_FLOWS[Number(e.target.value)][0])}>
            {flows.flows.map((label, i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
