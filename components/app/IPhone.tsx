import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** App screens are designed on a 390×844 canvas (iPhone 15 logical size). */
export const SCREEN_W = 390;
export const SCREEN_H = 844;

type Props = {
  /** Outer width of the device in CSS px. */
  width?: number;
  children: ReactNode;
  /** When set, the whole phone becomes a link (static mockups). */
  href?: string;
  label?: string;
  /** Live phones accept taps; static mockups are inert. */
  live?: boolean;
  className?: string;
};

function StatusBar() {
  return (
    <div className="iphone-status" aria-hidden="true">
      <span className="iphone-time">9:41</span>
      <span className="iphone-icons">
        <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
          <rect x="0" y="8" width="3.2" height="4" rx="1" />
          <rect x="5" y="5.5" width="3.2" height="6.5" rx="1" />
          <rect x="10" y="3" width="3.2" height="9" rx="1" />
          <rect x="15" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 008.5.7 10.2 10.2 0 001.3 3.6l1.2 1.2a8.5 8.5 0 016-2.4z" />
          <path d="M8.5 5.8c1.4 0 2.6.5 3.6 1.4l1.2-1.2a6.8 6.8 0 00-9.6 0l1.2 1.2c1-.9 2.2-1.4 3.6-1.4z" />
          <path d="M8.5 9.1c.5 0 1 .2 1.3.5L8.5 11 7.2 9.6c.3-.3.8-.5 1.3-.5z" />
        </svg>
        <span className="iphone-battery">
          <span />
        </span>
      </span>
    </div>
  );
}

export default function IPhone({ width = 258, children, href, label, live = false, className = "" }: Props) {
  const bezel = Math.round(width * 0.042 * 10) / 10;
  const inner = width - bezel * 2;
  const scale = inner / SCREEN_W;

  const phone = (
    <div
      className={`iphone ${live ? "iphone-live" : ""} ${className}`}
      style={{ "--w": `${width}px`, "--bezel": `${bezel}px` } as CSSProperties}
    >
      <span className="iphone-key iphone-key-action" aria-hidden="true" />
      <span className="iphone-key iphone-key-up" aria-hidden="true" />
      <span className="iphone-key iphone-key-down" aria-hidden="true" />
      <span className="iphone-key iphone-key-power" aria-hidden="true" />
      <div className="iphone-screen" style={{ width: inner, height: (inner * SCREEN_H) / SCREEN_W }}>
        <div className="iphone-canvas" style={{ transform: `scale(${scale})` }} inert={!live}>
          <StatusBar />
          <div className="iphone-app">{children}</div>
          <div className="iphone-island" aria-hidden="true" />
          <div className="iphone-home" aria-hidden="true" />
        </div>
        <div className="iphone-glare" aria-hidden="true" />
      </div>
    </div>
  );

  if (!href) return phone;
  // Screens contain their own <a> elements, and <a> cannot nest inside <a>: the
  // browser would split the markup and break hydration. So the link is a sibling
  // laid over the phone rather than a wrapper around it.
  const cover = href.startsWith("#") ? (
    <a href={href} aria-label={label} className="iphone-link-cover" />
  ) : (
    <Link href={href} aria-label={label} className="iphone-link-cover" />
  );
  return (
    <div className="iphone-link" style={{ "--w": `${width}px` } as CSSProperties}>
      {phone}
      {cover}
    </div>
  );
}
