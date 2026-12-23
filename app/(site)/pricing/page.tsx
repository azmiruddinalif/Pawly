import Block from "@/components/site/Block";
import { CtaBand, FaqList, PageHero } from "@/components/site/sections";
import { ArrowLink, Btn, Checks, Title, rv } from "@/components/site/ui";
import type { Dictionary } from "@/lib/copy";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { breadcrumbLd, faqLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("pricing", "/pricing");
}

type Plan = Dictionary["pricing"]["parents"]["plans"][number];

/** One plan. A plan with a badge is the highlighted one in its group. */
function PlanCard({ plan, cta }: { plan: Plan; cta: string }) {
  const featured = Boolean(plan.badge);
  return (
    <article className={`card plan ${featured ? "plan-featured" : ""}`} {...rv}>
      <div className="plan-top">
        <h3 className="h3" style={{ fontSize: 20 }}>
          {plan.name}
        </h3>
        {plan.badge ? <span className="badge">{plan.badge}</span> : null}
      </div>
      <div>
        <div className="price">
          <b>{plan.price}</b>
          <span>{plan.period}</span>
        </div>
        {plan.note ? <p className="plan-note">{plan.note}</p> : null}
      </div>
      <hr className="rule" />
      <Checks items={plan.features} />
      <div className="plan-cta">
        <Btn href="#get" variant={featured ? "gold" : "ghost"}>
          {cta} {plan.name}
        </Btn>
        {plan.fine ? <p className="plan-fine">{plan.fine}</p> : null}
      </div>
    </article>
  );
}

export default async function PricingPage() {
  const dict = await site();
  const p = dict.pricing;

  return (
    <>
      <JsonLd data={[faqLd(dict.faq), breadcrumbLd(dict.meta.titles.pricing, "/pricing")]} />
      <Block id="pricing.hero">
      <PageHero title={p.hero.title} em={p.hero.titleEm} lead={p.hero.lead} />
      </Block>

      <Block id="pricing.parents">
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: 20 }}>
          <h2 className="eyebrow">{p.parents.label}</h2>
          <div className="plans plans-2">
            {p.parents.plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} cta={p.choose} />
            ))}
          </div>
        </div>
      </section>
      </Block>

      <Block id="pricing.vets">
      <section id="vet-plans" className="section-sm">
        <div className="wrap" style={{ display: "grid", gap: 20 }}>
          <h2 className="eyebrow">{p.vets.label}</h2>
          <div className="plans plans-4">
            {p.vets.plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} cta={p.choose} />
            ))}
          </div>
          <div className="plans-foot" {...rv}>
            <p className="body">{p.note}</p>
            <ArrowLink href="/vets">{p.vetsLink}</ArrowLink>
          </div>
        </div>
      </section>
      </Block>

      <Block id="pricing.faq">
      <section id="faq" className="section-sm">
        <div className="wrap faq-grid">
          <div className="head">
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
      <CtaBand title={p.cta.title} em={p.cta.titleEm} body={p.cta.body} />
      </Block>
    </>
  );
}
