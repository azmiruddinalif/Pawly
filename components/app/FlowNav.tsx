"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; num: string; title: string; count: number };

/** Sticky row of flow chips: jumps to a flow and highlights the one in view. */
export default function FlowNav({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // A flow is "current" while it crosses a band just below the sticky bars.
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Keep the current chip visible inside the horizontal rail.
  useEffect(() => {
    const rail = railRef.current;
    const chip = active ? rail?.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!rail || !chip) return;
    const left = chip.offsetLeft - rail.clientWidth / 2 + chip.offsetWidth / 2;
    rail.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="flow-nav" aria-label={label}>
      <div className="wrap">
        <div className="flow-nav-rail" ref={railRef}>
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              data-id={it.id}
              className="flow-chip"
              aria-current={active === it.id ? "true" : undefined}
            >
              <span className="flow-chip-num">{it.num}</span>
              {it.title}
              <span className="flow-chip-count">{it.count}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
