import type { ReactNode } from "react";
import { formatNumber } from "@/lib/format";
import { Eyebrow, StoreButtons, Title, rv } from "./ui";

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
export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {items.map((s, i) => (
        <li key={s.title} className="step" {...rv}>
          <span className="serif-num">{formatNumber(0) + formatNumber(i + 1)}</span>
          <h3 className="h3">{s.title}</h3>
          <p className="body">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Minimal text card for one kind of pet: number, name, blurb and feature tags. */
export function SpeciesCard({ index, item }: { index: number; item: { name: string; blurb: string; points: string[] } }) {
  return (
    <article className="species-card" {...rv}>
      <span className="species-num">{formatNumber(0) + formatNumber(index + 1)}</span>
      <h3 className="species-name">{item.name}</h3>
      <p className="body">{item.blurb}</p>
      <ul className="species-tags">
        {item.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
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
  title,
  em,
  body,
  children,
}: {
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
            {children ?? <StoreButtons />}
          </div>
        </div>
      </div>
    </section>
  );
}
