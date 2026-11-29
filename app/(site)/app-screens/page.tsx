import Block from "@/components/site/Block";
import { APP_FLOWS } from "@/components/app/flows";
import TryApp from "@/components/app/TryApp";
import { PageHero } from "@/components/site/sections";
import { Btn, Eyebrow, Phone, demoHref, rv } from "@/components/site/ui";
import { formatNumber } from "@/lib/i18n";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("screens", "/app-screens");
}

const FLOWS = APP_FLOWS;

export default async function ScreensPage() {
  const { lang, dict } = await site();
  const p = dict.screensPage;
  const two = (n: number) => (n < 10 ? formatNumber(lang, 0) : "") + formatNumber(lang, n);
  const offsets = FLOWS.map((_, i) => FLOWS.slice(0, i).reduce((n, f) => n + f.length, 0));

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.screens, "/app-screens")]} />
      <Block id="screens.hero">
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} em={p.hero.titleEm} lead={p.hero.lead} />
      </Block>

      <Block id="screens.demo">
      <TryApp lang={lang} labels={dict.demo} titles={dict.screens} />
      </Block>

      <Block id="screens.gallery">
      {FLOWS.map((flow, i) => (
        <section key={i} id={i === FLOWS.length - 1 ? "vet-app" : undefined} className="section-sm hairline-top">
          <div className="wrap" style={{ display: "grid", gap: 40 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: 20 }}>
              <div className="head">
                <div {...rv}>
                  <Eyebrow>
                    {p.flowLabel} {two(i + 1)}
                  </Eyebrow>
                </div>
                <h2 className="display-sm" {...rv}>
                  {p.flows[i].title}
                </h2>
                <p className="body" {...rv}>
                  {p.flows[i].body}
                </p>
              </div>
              <div {...rv}>
                <Btn lang={lang} href={demoHref(lang, flow[0], true)} variant="ghost" size="sm" arrow>
                  {dict.common.playFlow}
                </Btn>
              </div>
            </div>
            <div className="gallery">
              {flow.map((name, k) => {
                const number = offsets[i] + k + 1;
                return (
                  <figure key={name} className="shot" {...rv}>
                    <Phone
                      name={name}
                      lang={lang}
                      width={176}
                      href={demoHref(lang, name, true)}
                      label={`${dict.demo.openIn} ${dict.screens[name]}`}
                    />
                    <figcaption>
                      <span>{two(number)}</span>
                      {dict.screens[name]}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      ))}
      </Block>
    </>
  );
}
