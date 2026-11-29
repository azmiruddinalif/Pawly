import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import IPhone from "@/components/app/IPhone";
import { SCREENS, type ScreenName } from "@/components/screens";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Elements marked with data-rv fade and rise into view on scroll.
 * ScrollEffects (in the layout) adds the `rv` class and `--rv-d` style to them,
 * which can happen before the streamed page content hydrates. Those attribute
 * changes are intended, so React should not report them as mismatches.
 */
export const rv = { "data-rv": "", suppressHydrationWarning: true } as const;

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

/** Serif headline with an italic gold emphasis part. */
export function Title({
  as: Tag = "h2",
  size = "display",
  text,
  em,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  size?: "display-xl" | "display" | "display-sm";
  text: string;
  em?: string;
  className?: string;
}) {
  return (
    <Tag className={`${size} ${className}`}>
      {text}
      {em ? (
        <>
          {" "}
          <em>{em}</em>
        </>
      ) : null}
    </Tag>
  );
}

export function Btn({
  lang,
  href,
  children,
  variant = "gold",
  size,
  arrow = false,
}: {
  lang: Locale;
  href: string;
  children: ReactNode;
  variant?: "gold" | "ghost";
  size?: "sm";
  arrow?: boolean;
}) {
  const cls = `btn btn-${variant}${size ? ` btn-${size}` : ""}`;
  const content = (
    <>
      {children}
      {arrow ? <ArrowRight size={16} aria-hidden="true" /> : null}
    </>
  );
  // In-page anchors use a plain link so the browser fires hashchange.
  if (href.startsWith("#")) {
    return (
      <a className={cls} href={href}>
        {content}
      </a>
    );
  }
  return (
    <Link className={cls} href={localePath(lang, href)}>
      {content}
    </Link>
  );
}

export function ArrowLink({ lang, href, children }: { lang: Locale; href: string; children: ReactNode }) {
  const cls = "link-arrow";
  const inner = (
    <>
      {children}
      <ArrowRight size={15} aria-hidden="true" />
    </>
  );
  return href.startsWith("#") ? (
    <a className={cls} href={href}>
      {inner}
    </a>
  ) : (
    <Link className={cls} href={localePath(lang, href)}>
      {inner}
    </Link>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((it) => (
        <li key={it}>
          <Check size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Link target that opens the live demo on a given screen. */
export function demoHref(lang: Locale, screen: ScreenName, onSamePage = false): string {
  return onSamePage ? `#try-${screen}` : `${localePath(lang, "/app-screens")}#try-${screen}`;
}

/** A static app screen in an iPhone frame, in the page's language. */
export function Phone({
  name,
  lang,
  width = 280,
  href,
  label,
}: {
  name: ScreenName;
  lang: Locale;
  width?: number;
  href?: string;
  label?: string;
}) {
  void lang; // copy is English-only; kept so callers stay locale-ready
  const Screen = SCREENS[name];
  return (
    <IPhone width={width} href={href} label={label}>
      <Screen />
    </IPhone>
  );
}

/** Store download buttons. */
export async function StoreButtons({ lang, dark = false }: { lang: Locale; dark?: boolean }) {
  void lang;
  const { common } = await getContent();
  const t = { on: common.downloadOn, get: common.getItOn };
  return (
    <div className="btn-row">
      <a className={`store-btn ${dark ? "dark" : ""}`} href="#get" aria-label="App Store" data-track="app-store">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.2zM14 5.3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />
        </svg>
        <span>
          <small>{t.on}</small>
          <b>App Store</b>
        </span>
      </a>
      <a className="store-btn dark" href="#get" aria-label="Google Play" data-track="google-play">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" fill="#2fd6a5" />
          <path d="m16.8 8.6-3.4 3.4-9.8-9.7c.2-.1.5-.2.8-.1.2 0 .4.1.6.2l11.8 6.2z" fill="#4c8bf5" />
          <path d="m16.8 15.4-11.8 6.2c-.4.2-.9.2-1.4.1l9.8-9.7 3.4 3.4z" fill="#f2524a" />
          <path d="m20.5 12c0 .6-.3 1.1-.8 1.4l-2.9 2-3.4-3.4 3.4-3.4 2.9 1.9c.5.4.8.9.8 1.5z" fill="#fbbc04" />
        </svg>
        <span>
          <small>{t.get}</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}
