"use client";

import { ChevronRight, Menu, Play, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/copy";
import Logo from "./Logo";

const ITEMS = [
  { path: "/features", key: "features" },
  { path: "/pets", key: "pets" },
  { path: "/stories", key: "stories" },
  { path: "/app-screens", key: "screens" },
  { path: "/vets", key: "vets" },
  { path: "/pricing", key: "pricing" },
] as const;

export default function SiteHeader({ nav, demo }: { nav: Dictionary["nav"]; demo: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const [hover, setHover] = useState<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // A marigold pill sits behind the hovered (or else the current) nav link and slides between them.
  useLayoutEffect(() => {
    const update = () => {
      const pill = pillRef.current;
      if (!pill) return;
      const target = hover ?? navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!target) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.left = `${target.offsetLeft}px`;
      pill.style.width = `${target.offsetWidth}px`;
      // Place it without animation the first time; slide only between links after that.
      if (!pill.dataset.ready) requestAnimationFrame(() => (pill.dataset.ready = "1"));
    };
    update();
    // Link widths change once the web font has loaded and when the window resizes.
    document.fonts?.ready.then(update);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [hover, pathname]);

  // Close the drawer on navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While open: lock page scroll, close on Escape, move focus into the drawer.
  useEffect(() => {
    if (!open) return;
    // Pin the body at the current offset so mobile browsers can't jump to the top,
    // then put the page back exactly where it was (instantly, not smooth-scrolled).
    const body = document.body;
    const y = window.scrollY;
    const prev = { position: body.style.position, top: body.style.top, width: body.style.width };
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.width = "100%";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus({ preventScroll: true });
    const menuBtn = menuRef.current;
    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      window.scrollTo({ top: y, behavior: "instant" });
      window.removeEventListener("keydown", onKey);
      menuBtn?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className="hdr">
        <div className="hdr-in">
          <Link href="/" className="brand" aria-label="Pawly">
            <Logo height={34} />
          </Link>

          <nav className="nav" aria-label={nav.main} ref={navRef} onMouseLeave={() => setHover(null)}>
            <span ref={pillRef} className="nav-pill" aria-hidden="true" />
            {ITEMS.map((it) => (
              <Link
                key={it.path}
                href={it.path}
                aria-current={pathname === it.path ? "page" : undefined}
                onMouseEnter={(e) => setHover(e.currentTarget)}
                onFocus={(e) => setHover(e.currentTarget)}
                onBlur={() => setHover(null)}
              >
                {nav[it.key]}
              </Link>
            ))}
          </nav>

          <div className="hdr-actions">
            <Link href="/demo" className="hdr-demo hide-m">
              <span className="hdr-demo-dot" aria-hidden="true">
                <Play size={11} fill="currentColor" strokeWidth={0} />
              </span>
              {demo}
            </Link>
            <Link href="/#get" className="btn btn-gold btn-sm hide-m">
              {nav.getApp}
            </Link>
            <button
              ref={menuRef}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={nav.openMenu}
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Side drawer (phones and tablets). Tapping outside closes it; no dimmed backdrop. */}
      <div className={`drawer-catch ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        id="mobile-nav"
        className={`drawer ${open ? "is-open" : ""}`}
        aria-label={nav.main}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer-head">
          <Link href="/" className="brand" aria-label="Pawly">
            <Logo height={34} />
          </Link>
          <button ref={closeRef} type="button" className="menu-btn drawer-close" aria-label={nav.closeMenu} onClick={() => setOpen(false)}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="drawer-nav">
          {ITEMS.map((it, i) => (
            <Link
              key={it.path}
              className="drawer-link"
              style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
              href={it.path}
              aria-current={pathname === it.path ? "page" : undefined}
            >
              {nav[it.key]}
              <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <Link href="/#get" className="btn btn-gold" onClick={() => setOpen(false)}>
            {nav.getApp}
          </Link>
        </div>
      </aside>
    </>
  );
}
