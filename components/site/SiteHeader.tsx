"use client";

import { ChevronRight, Menu, PawPrint, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";

const ITEMS = [
  { path: "/features", key: "features" },
  { path: "/pets", key: "pets" },
  { path: "/stories", key: "stories" },
  { path: "/app-screens", key: "screens" },
  { path: "/vets", key: "vets" },
  { path: "/pricing", key: "pricing" },
] as const;

export default function SiteHeader({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While open: lock page scroll, close on Escape, move focus into the drawer.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const menuBtn = menuRef.current;
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link href={localePath(lang, "/")} className="brand" aria-label="Pawly">
            <span className="brand-mark">
              <PawPrint size={18} strokeWidth={2} aria-hidden="true" />
            </span>
            Pawly
          </Link>

          <nav className="nav" aria-label={nav.main}>
            {ITEMS.map((it) => (
              <Link key={it.path} href={localePath(lang, it.path)} aria-current={pathname === it.path ? "page" : undefined}>
                {nav[it.key]}
              </Link>
            ))}
          </nav>

          <div className="hdr-actions">
            <Link href={`${localePath(lang, "/")}#get`} className="btn btn-gold btn-sm hide-m">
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
          <Link href={localePath(lang, "/")} className="brand" aria-label="Pawly">
            <span className="brand-mark">
              <PawPrint size={18} strokeWidth={2} aria-hidden="true" />
            </span>
            Pawly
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
              href={localePath(lang, it.path)}
              aria-current={pathname === it.path ? "page" : undefined}
            >
              {nav[it.key]}
              <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <Link href={`${localePath(lang, "/")}#get`} className="btn btn-gold" onClick={() => setOpen(false)}>
            {nav.getApp}
          </Link>
        </div>
      </aside>
    </>
  );
}
