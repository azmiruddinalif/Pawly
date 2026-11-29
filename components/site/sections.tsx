import type { ReactNode } from "react";
import PetIcon from "@/components/ui/PetIcon";
import { formatNumber, type Dictionary, type Locale } from "@/lib/i18n";
import { Checks, Eyebrow, StoreButtons, Title, rv } from "./ui";

export function PageHero({
  eyebrow,
  title,
  em,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="glow glow-teal" style={{ width: 520, height: 420, right: "-8%", top: "-20%" }} aria-hidden="true" />
      <div className="wrap rel">
        <div className="head">
          <div {...rv}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <div {...rv}>
            <Title as="h1" size="display-xl" text={title} em={em} />
          </div>
          {lead ? (
            <p className="lead" {...rv}>
              {lead}
            </p>
          ) : null}
          {children ? <div {...rv}>{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

/** Numbered three-step row. */
export function Steps({ lang, items }: { lang: Locale; items: { title: string; body: string }[] }) {
  return (
    <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {items.map((s, i) => (
        <li key={s.title} className="step" {...rv}>
          <span className="serif-num">{formatNumber(lang, 0) + formatNumber(lang, i + 1)}</span>
          <h3 className="h3">{s.title}</h3>
          <p className="body">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function SpeciesCard({ kind, item }: { kind: string; item: { name: string; blurb: string; points: string[] } }) {
  return (
    <article className="card card-hover species-card" {...rv}>
      <div className="species-art">
        <PetIcon kind={kind} size={54} color="currentColor" />
      </div>
      <div className="species-body">
        <h3 className="display-sm" style={{ fontSize: 30 }}>
          {item.name}
        </h3>
        <p className="body">{item.blurb}</p>
        <Checks items={item.points} />
      </div>
    </article>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f, i) => (
        <details key={f.q} className="faq" open={i === 0} {...rv}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action with store buttons. */
export function CtaBand({
  lang,
  title,
  em,
  body,
  children,
}: {
  lang: Locale;
  title: string;
  em?: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section className="section-sm" id="get">
      <div className="wrap">
        <div className="cta" {...rv}>
          <div className="glow glow-gold" style={{ width: 360, height: 260, left: "-6%", bottom: "-30%" }} aria-hidden="true" />
          <div className="head center rel">
            <Title text={title} em={em} />
            <p className="lead">{body}</p>
            {children ?? <StoreButtons lang={lang} />}
          </div>
        </div>
      </div>
    </section>
  );
}

export type { Dictionary };
