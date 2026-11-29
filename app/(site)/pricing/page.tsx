import Block from "@/components/site/Block";
import { CtaBand, FaqList, PageHero } from "@/components/site/sections";
import { Btn, Checks, Eyebrow, Title, rv } from "@/components/site/ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd, faqLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("pricing", "/pricing");
}

type Plan = Dictionary["pricing"]["parents"]["plans"][number];

function PlanCard({ lang, plan, featured, cta }: { lang: Locale; plan: Plan; featured: boolean; cta: string }) {
  return (
    <article className={`card plan ${featured ? "plan-featured" : ""}`} {...rv}>
      <div className="plan-top">
        <h3 className="h3" style={{ fontSize: 20 }}>
          {plan.name}
        </h3>
        {plan.badge ? <span className="badge">{plan.badge}</span> : null}
      </div>
      <div className="price">
        <b>{plan.price}</b>
        <span>{plan.period}</span>
      </div>
      <hr className="rule" />
      <Checks items={plan.features} />
      <Btn lang={lang} href="#get" variant={featured ? "gold" : "ghost"}>
        {cta} {plan.name}
      </Btn>
    </article>
  );
}

export default async function PricingPage() {
  const { lang, dict } = await site();
  const p = dict.pricing;

  return (
    <>
      <JsonLd data={[faqLd(dict.faq), breadcrumbLd(dict.meta.titles.pricing, "/pricing")]} />
      <Block id="pricing.hero">
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} em={p.hero.titleEm} lead={p.hero.lead} />
      </Block>

      <Block id="pricing.parents">
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: 28 }}>
          <div {...rv}>
            <Eyebrow>{p.parents.label}</Eyebrow>
          </div>
          <div className="plans plans-2">
            {p.parents.plans.map((plan) => (
              <PlanCard key={plan.name} lang={lang} plan={plan} featured={Boolean(plan.badge)} cta={p.choose} />
            ))}
          </div>
        </div>
      </section>
      </Block>

      <Block id="pricing.vets">
      <section className="section-sm">
        <div className="wrap" style={{ display: "grid", gap: 28 }}>
          <div {...rv}>
            <Eyebrow>{p.vets.label}</Eyebrow>
          </div>
          <div className="plans plans-3">
            {p.vets.plans.map((plan, i) => (
              <PlanCard key={plan.name} lang={lang} plan={plan} featured={i === 1} cta={p.choose} />
            ))}
          </div>
          <p className="body" style={{ fontSize: 14 }} {...rv}>
            {p.note}
          </p>
        </div>
      </section>
      </Block>

      <Block id="pricing.faq">
      <section className="section-sm">
        <div className="wrap faq-grid">
          <div className="head">
            <div {...rv}>
              <Eyebrow>{dict.home.faq.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={dict.home.faq.title} />
            </div>
            <p className="lead" {...rv}>
              {dict.home.faq.lead}
            </p>
          </div>
          <FaqList items={dict.faq} />
        </div>
      </section>
      </Block>

      <Block id="pricing.cta">
      <CtaBand lang={lang} title={p.cta.title} em={p.cta.titleEm} body={p.cta.body} />
      </Block>
    </>
  );
}
