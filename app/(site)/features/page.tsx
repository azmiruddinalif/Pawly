import Block from "@/components/site/Block";
import {
  Bell,
  CalendarClock,
  FileText,
  HeartPulse,
  MapPin,
  MousePointerClick,
  PawPrint,
  Syringe,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";
import { CtaBand, PageHero, Steps } from "@/components/site/sections";
import { Btn, Checks, Eyebrow, Phone, Title, demoHref, rv } from "@/components/site/ui";
import { formatNumber } from "@/lib/i18n";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("features", "/features");
}

const ICONS: LucideIcon[] = [CalendarClock, MousePointerClick, Bell, HeartPulse, Syringe, MapPin, CalendarDays, FileText, PawPrint];

export default async function FeaturesPage() {
  const { lang, dict } = await site();
  const f = dict.features;

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.features, "/features")]} />
      <Block id="features.hero">
      <PageHero eyebrow={f.hero.eyebrow} title={f.hero.title} em={f.hero.titleEm} lead={f.hero.lead} />
      </Block>

      <Block id="features.grid">
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap grid-3">
          {f.items.map((it, i) => {
            const Icon = ICONS[i];
            return (
              <article key={it.title} className="card card-hover feature" {...rv}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="icon-box">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="num">
                    {formatNumber(lang, 0)}
                    {formatNumber(lang, i + 1)}
                  </span>
                </div>
                <h2 className="h3">{it.title}</h2>
                <p className="body">{it.body}</p>
              </article>
            );
          })}
        </div>
      </section>
      </Block>

      <Block id="features.how">
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div className="head">
            <div {...rv}>
              <Eyebrow>{f.how.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={f.how.title} em={f.how.titleEm} />
            </div>
          </div>
          <Steps lang={lang} items={f.how.items} />
        </div>
      </section>
      </Block>

      <Block id="features.privacy">
      <section className="section-sm">
        <div className="wrap split flip">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{f.privacy.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={f.privacy.title} />
            </div>
            <p className="lead" {...rv}>
              {f.privacy.lead}
            </p>
            <div {...rv}>
              <Checks items={f.privacy.points} />
            </div>
          </div>
          <div className="stage" {...rv}>
            <div className="stage-ring" aria-hidden="true" />
            <Phone name="Profile" lang={lang} width={290} href={demoHref(lang, "Profile")} label={`${dict.demo.openIn} ${dict.screens.Profile}`} />
          </div>
        </div>
      </section>
      </Block>

      <Block id="features.cta">
      <CtaBand lang={lang} title={f.cta.title} body={f.cta.body}>
        <div className="btn-row">
          <Btn lang={lang} href="/app-screens#try" arrow>
            {dict.common.tryDemo}
          </Btn>
          <Btn lang={lang} href="/stories" variant="ghost">
            {f.cta.secondary}
          </Btn>
        </div>
      </CtaBand>
      </Block>
    </>
  );
}
