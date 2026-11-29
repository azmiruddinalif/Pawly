"use client";

import { ArrowUpRight, Menu, PawPrint, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const path = pathname;
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu on navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scroll while the full-screen menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`hdr ${open ? "is-open" : ""}`}>
      <div className="wrap hdr-in">
        <Link href={localePath(lang, "/")} className="brand" aria-label="Pawly">
          <span className="brand-mark">
            <PawPrint size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          Pawly
        </Link>

        <nav className="nav" aria-label={nav.main}>
          {ITEMS.map((it) => (
            <Link key={it.path} href={localePath(lang, it.path)} aria-current={path === it.path ? "page" : undefined}>
              {nav[it.key]}
            </Link>
          ))}
        </nav>

        <div className="hdr-actions">
          <Link href={`${localePath(lang, "/")}#get`} className="btn btn-gold btn-sm hide-m">
            {nav.getApp}
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="mnav" hidden={!open} aria-label={nav.main}>
        <div className="wrap mnav-in" style={{ height: "calc(100dvh - 77px)", overflowY: "auto" }}>
          {ITEMS.map((it) => (
            <Link
              key={it.path}
              className="mlink"
              href={localePath(lang, it.path)}
              aria-current={path === it.path ? "page" : undefined}
            >
              {nav[it.key]}
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ))}
          <Link href={`${localePath(lang, "/")}#get`} className="btn btn-gold">
            {nav.getApp}
          </Link>
        </div>
      </nav>
    </header>
  );
}
