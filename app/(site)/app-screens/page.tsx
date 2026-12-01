import { MousePointerClick, Play } from "lucide-react";
import Block from "@/components/site/Block";
import { APP_FLOWS } from "@/components/app/flows";
import FlowNav from "@/components/app/FlowNav";
import TryApp from "@/components/app/TryApp";
import { PageHero } from "@/components/site/sections";
import { Btn, Phone, demoHref, rv } from "@/components/site/ui";
import { formatNumber } from "@/lib/format";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("screens", "/app-screens");
}

const FLOWS = APP_FLOWS;
const flowId = (i: number) => (i === FLOWS.length - 1 ? "vet-app" : `flow-${i + 1}`);

export default async function ScreensPage() {
  const dict = await site();
  const p = dict.screensPage;
  const two = (n: number) => (n < 10 ? formatNumber(0) : "") + formatNumber(n);
  const offsets = FLOWS.map((_, i) => FLOWS.slice(0, i).reduce((n, f) => n + f.length, 0));
  const navItems = FLOWS.map((flow, i) => ({ id: flowId(i), num: two(i + 1), title: p.flows[i].title, count: flow.length }));

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.screens, "/app-screens")]} />
      <Block id="screens.hero">
        <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} em={p.hero.titleEm} lead={p.hero.lead} />
      </Block>

      <Block id="screens.demo">
        <TryApp labels={dict.demo} titles={dict.screens} fullLabel={dict.demoPage.openFull} />
      </Block>

      <Block id="screens.gallery">
        <FlowNav items={navItems} label={p.jumpTo} />
        {FLOWS.map((flow, i) => (
          <section key={i} id={flowId(i)} className={`flow-sec ${i % 2 ? "alt" : ""}`}>
            <div className="wrap flow-grid">
              <header className="flow-head">
                <div className="flow-num" {...rv}>
                  <span>{two(i + 1)}</span>
                  <small>
                    {p.flowLabel} · {p.screensCount.replace("{n}", formatNumber(flow.length))}
                  </small>
                </div>
                <h2 className="display-sm" {...rv}>
                  {p.flows[i].title}
                </h2>
                <p className="body" {...rv}>
                  {p.flows[i].body}
                </p>
                <ol className="flow-steps" {...rv}>
                  {flow.map((name, k) => (
                    <li key={name}>
                      <a href={demoHref(name)}>
                        <span>{two(offsets[i] + k + 1)}</span>
                        {dict.screens[name]}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="flow-actions" {...rv}>
                  <Btn href={demoHref(flow[0])} size="sm">
                    <Play size={14} aria-hidden="true" /> {dict.common.playFlow}
                  </Btn>
                  <span className="flow-hint">
                    <MousePointerClick size={15} aria-hidden="true" /> {p.tapHint}
                  </span>
                </div>
              </header>

              <div className="flow-shots">
                {flow.map((name, k) => (
                  <figure key={name} className="shot" {...rv}>
                    <div className="shot-phone">
                      <Phone name={name} width={228} href={demoHref(name)} label={`${dict.demo.openIn} ${dict.screens[name]}`} />                    </div>
                    <figcaption>
                      <span>{two(offsets[i] + k + 1)}</span>
                      {dict.screens[name]}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ))}
      </Block>
    </>
  );
}
