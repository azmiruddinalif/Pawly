"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Very subtle shifts of the page's base tone as you move through sections. */
const TINTS = ["#ffffff", "#fbfcfb", "#ffffff", "#f9fbfa", "#ffffff", "#fcfcfa"];

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? "";
  if (!Number.isFinite(target)) return;
  const fmt = new Intl.NumberFormat("en-US");
  const start = performance.now();
  const dur = 1400;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 4)))) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site-root");
    const main = root?.querySelector("main");
    if (!root || !main) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- Reveal: elements marked data-rv, staggered among siblings ----
    const targets = Array.from(main.querySelectorAll<HTMLElement>("[data-rv]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("rv-in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    if (!reduce) {
      for (const el of targets) {
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-rv")) : [];
        el.style.setProperty("--rv-d", `${Math.min(sibs.indexOf(el), 5) * 90}ms`);
        el.classList.add("rv");
        io.observe(el);
      }
    }

    // ---- Count-up numbers ----
    const counters = Array.from(main.querySelectorAll<HTMLElement>("[data-count]"));
    const cio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          if (!reduce) countUp(e.target as HTMLElement);
          cio.unobserve(e.target);
        }
      },
      { threshold: 0.4 },
    );
    counters.forEach((c) => cio.observe(c));

    // ---- Scroll progress, header state, section tint ----
    const sections = Array.from(main.children) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      doc.toggleAttribute("data-scrolled", window.scrollY > 8);
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top < mid) idx = i;
      });
      root.style.setProperty("--tint", TINTS[idx % TINTS.length]);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      cio.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
