"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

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

    // ---- Scroll progress and header state ----
    let raf = 0;
    let lastY = window.scrollY;
    const header = document.querySelector<HTMLElement>(".hdr");
    const update = () => {
      raf = 0;
      // The mobile menu pins the body while open; its offset jumps aren't real scrolling.
      if (document.body.style.position === "fixed") return;
      const doc = document.documentElement;
      const y = Math.max(0, window.scrollY);
      const max = doc.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? y / max : 0));
      doc.toggleAttribute("data-scrolled", y > 8);

      // Header: hide while scrolling down, show again on scroll up or near the top.
      const dy = y - lastY;
      const hdrH = header?.offsetHeight ?? 76;
      // Only keyboard focus keeps it shown; a tapped button (or the menu button refocused
      // after closing the drawer) must not pin the header open.
      const focusInHeader = !!header?.querySelector(":focus-visible");
      if (y <= hdrH || focusInHeader) doc.removeAttribute("data-hdr-hidden");
      else if (dy > 6) doc.setAttribute("data-hdr-hidden", "");
      else if (dy < -6) doc.removeAttribute("data-hdr-hidden");
      if (Math.abs(dy) > 6 || y <= hdrH) lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const showHeader = () => {
      if (header?.querySelector(":focus-visible")) document.documentElement.removeAttribute("data-hdr-hidden");
    };
    header?.addEventListener("focusin", showHeader);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      cio.disconnect();
      cancelAnimationFrame(raf);
      header?.removeEventListener("focusin", showHeader);
      document.documentElement.removeAttribute("data-hdr-hidden");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
