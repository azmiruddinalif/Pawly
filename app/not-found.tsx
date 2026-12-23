import type { Metadata } from "next";
import { House, LayoutGrid, Play, Stethoscope, Tag } from "lucide-react";
import Link from "next/link";
import NotFoundSearch from "@/components/site/NotFoundSearch";
import SiteChrome from "@/components/site/SiteChrome";
import { site } from "@/lib/site";
// The 404 page sits outside the (site) route group, so it loads the site styles itself.
import "./(site)/site.css";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await site();
  return {
    title: dict.meta.titles.notFound,
    description: dict.notFound.body,
    alternates: { canonical: null },
    robots: { index: false, follow: true },
  };
}

/** Pages people most likely wanted. Add help, contact and the vet directory here as they ship. */
const POPULAR = [
  { key: "home", href: "/", icon: House },
  { key: "features", href: "/features", icon: LayoutGrid },
  { key: "pricing", href: "/pricing", icon: Tag },
  { key: "vets", href: "/vets", icon: Stethoscope },
  { key: "demo", href: "/demo", icon: Play },
] as const;

/** Paw prints that wander off to the right and fade: x, y, rotation, opacity. */
const TRAIL = [
  [36, 212, 90, 1],
  [88, 234, 90, 0.92],
  [140, 212, 90, 0.82],
  [192, 234, 90, 0.72],
  [244, 212, 90, 0.62],
  [296, 234, 90, 0.52],
  [350, 210, 70, 0.42],
  [398, 222, 115, 0.32],
  [450, 200, 60, 0.22],
  [500, 226, 125, 0.14],
  [554, 204, 80, 0.07],
];

function Paw() {
  return (
    <>
      <ellipse cx="0" cy="4" rx="7" ry="6" />
      <circle cx="-7" cy="-5.5" r="2.8" />
      <circle cx="-2.5" cy="-9" r="2.8" />
      <circle cx="2.5" cy="-9" r="2.8" />
      <circle cx="7" cy="-5.5" r="2.8" />
    </>
  );
}

export default async function NotFound() {
  const dict = await site();
  const t = dict.notFound;
  return (
    <SiteChrome>
      <section className="nf">
        <div className="wrap">
          <svg className="nf-art" viewBox="0 0 600 250" aria-hidden="true">
            <text x="180" y="176" textAnchor="middle">
              4
            </text>
            <circle cx="300" cy="112" r="60" fill="var(--marigold)" />
            <g transform="translate(300 118) scale(3.1)" fill="var(--ink)">
              <Paw />
            </g>
            <text x="420" y="176" textAnchor="middle">
              4
            </text>
            <g fill="var(--gold-2)">
              {TRAIL.map(([x, y, turn, opacity]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`} opacity={opacity}>
                  <Paw />
                </g>
              ))}
            </g>
          </svg>

          <p className="eyebrow">{t.code}</p>
          <h1 className="display-xl">{t.title}</h1>
          <p className="lead">{t.body}</p>

          <NotFoundSearch copy={t} titles={dict.meta.titles} />

          <h2 className="nf-popular">{t.popular}</h2>
          <nav className="nf-pages" aria-label={t.popular}>
            {POPULAR.map(({ key, href, icon: Icon }) => (
              <Link key={key} href={href} className="nf-page">
                <Icon aria-hidden="true" />
                <span>
                  <b>{t.pages[key].title}</b>
                  <small>{t.pages[key].body}</small>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </SiteChrome>
  );
}
