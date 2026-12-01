"use client";

import { ChevronLeft, Maximize2, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SCREENS, isScreen, type ScreenName } from "@/components/screens";
import { formatNumber } from "@/lib/format";
import type { Dictionary } from "@/lib/copy";
import { APP_FLOWS } from "./flows";
import IPhone from "./IPhone";
import { useAppNav } from "./useAppNav";

export default function TryApp({
  labels,
  titles,
  flows = APP_FLOWS,
  id = "try",
  fullLabel,
}: {
  labels: Dictionary["demo"];
  titles: Dictionary["screens"];
  flows?: ScreenName[][];
  id?: string;
  /** Text for the link that opens the same screen in the full-screen demo. */
  fullLabel?: string;
}) {
  const FLOWS = flows;
  const first = FLOWS[0][0];
  const { current, dir, key, canGoBack, go, jump, back, tap } = useAppNav(first);
  const [touched, setTouched] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const found = FLOWS.findIndex((f) => f.includes(current));
  const flowIdx = Math.max(0, found);
  const flow = FLOWS[flowIdx];
  const step = flow.indexOf(current);
  const Screen = SCREENS[current];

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

  const stepText = labels.stepOf
    .replace("{n}", formatNumber(step + 1))
    .replace("{total}", formatNumber(flow.length));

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
                <button type="button" className="btn btn-ghost btn-sm" onClick={back} disabled={!canGoBack}>
                  <ChevronLeft size={16} aria-hidden="true" />
                  {labels.back}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => jump(first)}
                  disabled={current === first && !canGoBack}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  {labels.restart}
                </button>
                {fullLabel ? (
                  <Link className="btn btn-gold btn-sm" href={`/demo?s=${current}`}>
                    <Maximize2 size={14} aria-hidden="true" />
                    {fullLabel}
                  </Link>
                ) : null}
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
                <div
                  key={key}
                  className={`iphone-anim anim-${dir}`}
                  onClick={(e) => {
                    if (tap(e)) setTouched(true);
                  }}
                >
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
