"use client";

import { ChevronLeft, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { SCREENS, isScreen, type ScreenName } from "@/components/screens";
import { formatNumber, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";
import { APP_FLOWS } from "./flows";
import IPhone from "./IPhone";

type Nav = { stack: ScreenName[]; dir: "fwd" | "back" | "fade"; n: number };

export default function TryApp({
  lang,
  labels,
  titles,
  flows = APP_FLOWS,
  id = "try",
}: {
  lang: Locale;
  labels: Dictionary["demo"];
  titles: Dictionary["screens"];
  flows?: ScreenName[][];
  id?: string;
}) {
  const FLOWS = flows;
  const first = FLOWS[0][0];
  const [nav, setNav] = useState<Nav>({ stack: [first], dir: "fade", n: 0 });
  const [touched, setTouched] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const current = nav.stack[nav.stack.length - 1];
  const found = FLOWS.findIndex((f) => f.includes(current));
  const flowIdx = Math.max(0, found);
  const flow = FLOWS[flowIdx];
  const step = flow.indexOf(current);
  const Screen = SCREENS[current];

  const go = useCallback((to: ScreenName) => {
    setNav((s) => {
      const cur = s.stack[s.stack.length - 1];
      if (to === cur) return s;
      if (s.stack[s.stack.length - 2] === to) return { stack: s.stack.slice(0, -1), dir: "back", n: s.n + 1 };
      return { stack: [...s.stack.slice(-30), to], dir: "fwd", n: s.n + 1 };
    });
  }, []);

  const jump = useCallback((to: ScreenName) => {
    setNav((s) => ({ stack: [to], dir: "fade", n: s.n + 1 }));
  }, []);

  const back = () => setNav((s) => (s.stack.length > 1 ? { stack: s.stack.slice(0, -1), dir: "back", n: s.n + 1 } : s));

  // Deep links like `#try-FindVet` open the demo on that screen.
  useEffect(() => {
    const apply = () => {
      const m = /^#try-(\w+)$/.exec(window.location.hash);
      if (!m || !isScreen(m[1]) || !FLOWS.some((f) => f.includes(m[1] as ScreenName))) return;
      jump(m[1]);
      setTouched(true);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    };
    const raf = requestAnimationFrame(apply);
    window.addEventListener("hashchange", apply);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", apply);
    };
  }, [jump, FLOWS]);

  const onTap = (e: MouseEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-to]");
    if (!el) return;
    e.preventDefault();
    const to = el.dataset.to ?? "";
    if (isScreen(to)) {
      go(to);
      setTouched(true);
    }
  };

  const stepText = labels.stepOf
    .replace("{n}", formatNumber(lang, step + 1))
    .replace("{total}", formatNumber(lang, flow.length));

  return (
    <section ref={sectionRef} id={id} className="section-sm">
      <div className="wrap">
        <div className="try" data-rv="" suppressHydrationWarning>
          <div className="glow glow-gold" style={{ width: 380, height: 300, left: "-10%", top: "-20%" }} aria-hidden="true" />
          <div className="try-grid">
            <div className="try-copy">
              <p className="eyebrow">
                <span className="live-dot" aria-hidden="true" />
                {labels.eyebrow}
              </p>
              <h2 className="display">
                {labels.title} <em>{labels.titleEm}</em>
              </h2>
              <p className="lead">{labels.lead}</p>

              <div className="try-flows" role="group" aria-label={labels.jumpLabel}>
                {labels.flows.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={i === flowIdx}
                    className="try-chip"
                    onClick={() => {
                      jump(FLOWS[i][0]);
                      setTouched(true);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="try-progress" aria-live="polite">
                <div className="try-step">
                  <span>{found >= 0 ? `${labels.flows[flowIdx]} · ${stepText}` : labels.eyebrow}</span>
                  <strong>{titles[current]}</strong>
                </div>
                <div className="try-dots">
                  {flow.map((s, i) => (
                    <button
                      key={s}
                      type="button"
                      aria-label={`${labels.goTo} ${titles[s]}`}
                      aria-current={s === current ? "step" : undefined}
                      className={`try-pip ${i <= step ? "is-done" : ""}`}
                      onClick={() => go(s)}
                    />
                  ))}
                </div>
              </div>

              <div className="try-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={back} disabled={nav.stack.length < 2}>
                  <ChevronLeft size={16} aria-hidden="true" />
                  {labels.back}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => jump(first)}
                  disabled={current === first && nav.stack.length === 1}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  {labels.restart}
                </button>
              </div>
            </div>

            <div className="try-stage">
              <div className="stage-ring" aria-hidden="true" />
              {!touched && (
                <span className="try-hint glass" aria-hidden="true">
                  {labels.hint}
                </span>
              )}
              <IPhone width={316} live>
                <div key={`${current}-${nav.n}`} className={`iphone-anim anim-${nav.dir}`} onClick={onTap}>
                  <Screen />
                </div>
              </IPhone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
