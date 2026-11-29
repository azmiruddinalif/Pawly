import Block from "@/components/site/Block";
import { CtaBand, PageHero } from "@/components/site/sections";
import { Btn, Eyebrow, Phone, Title, demoHref, rv } from "@/components/site/ui";
import { formatNumber } from "@/lib/i18n";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("stories", "/stories");
}

export default async function StoriesPage() {
  const { lang, dict } = await site();
  const s = dict.stories;
  const two = (n: number) => formatNumber(lang, 0) + formatNumber(lang, n);

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.stories, "/stories")]} />
      <Block id="stories.hero">
      <PageHero eyebrow={s.hero.eyebrow} title={s.hero.title} em={s.hero.titleEm} lead={s.hero.lead} />
      </Block>

      <Block id="stories.items">
      {s.items.map((st, i) => (
        <section key={st.title} id={`story-${i + 1}`} className="section-sm hairline-top" style={{ scrollMarginTop: 80 }}>
          <div className={`wrap story-block ${i % 2 ? "flip" : ""}`}>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div className="story-person" {...rv}>
                <span className="monogram" aria-hidden="true">
                  {st.name.charAt(0)}
                </span>
                <span>
                  <b>{st.name}</b>
                  <small>{st.role}</small>
                </span>
                <span className="chip" style={{ marginLeft: "auto" }}>
                  {s.storyLabel} {two(i + 1)}
                </span>
              </div>
              <div {...rv}>
                <Title text={st.title} size="display-sm" />
              </div>
              <p className="lead" {...rv}>
                {st.body}
              </p>
              <ol className="story-steps" style={{ margin: 0, padding: 0, listStyle: "none" }} {...rv}>
                {st.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div {...rv}>
                <Btn lang={lang} href={demoHref(lang, st.screens[0])} variant="ghost" arrow>
                  {dict.common.playFlow}
                </Btn>
              </div>
            </div>
            <div className="phone-trio" {...rv}>
              {st.screens.map((name, k) => (
                <Phone
                  key={name}
                  name={name}
                  lang={lang}
                  width={k === 1 ? 220 : 196}
                  href={demoHref(lang, name)}
                  label={`${dict.demo.openIn} ${dict.screens[name]}`}
                />
              ))}
            </div>
          </div>
        </section>
      ))}
      </Block>

      <Block id="stories.vets">
      <section id="vet-side" className="section hairline-top" style={{ scrollMarginTop: 80 }}>
        <div className="wrap" style={{ display: "grid", gap: 48 }}>
          <div className="head">
            <div {...rv}>
              <Eyebrow>{s.vetSide.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={s.vetSide.title} em={s.vetSide.titleEm} />
            </div>
            <p className="lead" {...rv}>
              {s.vetSide.lead}
            </p>
          </div>
          <div className="grid-2">
            {s.vetSide.items.map((v) => (
              <article key={v.name} className="card story" {...rv}>
                <div className="story-person">
                  <span className="monogram" aria-hidden="true">
                    {v.name.replace(/^(Dr\.|ডা\.)\s*/, "").charAt(0)}
                  </span>
                  <span>
                    <b>{v.name}</b>
                    <small>{v.role}</small>
                  </span>
                  <span className="chip" style={{ marginLeft: "auto" }}>
                    {v.tag}
                  </span>
                </div>
                <h3 className="display-sm">{v.title}</h3>
                <ol className="story-steps" style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {v.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>
      </Block>

      <Block id="stories.cta">
      <CtaBand lang={lang} title={s.cta.title} em={s.cta.titleEm} body={s.cta.body}>
        <div className="btn-row">
          <Btn lang={lang} href="/app-screens#try" arrow>
            {dict.common.tryDemo}
          </Btn>
          <Btn lang={lang} href="/app-screens" variant="ghost">
            {s.cta.secondary}
          </Btn>
        </div>
      </CtaBand>
      </Block>
    </>
  );
}
