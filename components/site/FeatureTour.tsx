"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Feature walkthrough. Wide screens: feature texts scroll past a pinned phone that
 * switches to each feature's screen. Narrow screens: each feature shows its own phone.
 * `phones` are server-rendered; this component only decides which one is shown.
 */
export default function FeatureTour({ steps, phones }: { steps: ReactNode[]; phones: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      // A step is "current" while it crosses the middle band of the viewport.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="tour">
      <div className="tour-steps">
        {steps.map((step, i) => (
          <article
            key={i}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            data-step={i}
            className={`tour-step ${i === active ? "is-active" : ""}`}
          >
            {step}
            <div className="tour-phone-inline">{phones[i]}</div>
          </article>
        ))}
      </div>
      <div className="tour-stage">
        <div className="tour-stage-in">
          <div className="tour-disc" aria-hidden="true" />
          {phones.map((phone, i) => (
            <div key={i} className={`tour-phone ${i === active ? "is-active" : ""}`} inert={i !== active}>
              {phone}
            </div>
          ))}
          <ol className="tour-dots" aria-hidden="true">
            {phones.map((_, i) => (
              <li key={i} className={i === active ? "is-active" : ""} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
