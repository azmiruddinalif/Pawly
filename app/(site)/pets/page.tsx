import Block from "@/components/site/Block";
import { CtaBand, PageHero, SpeciesCard, Steps } from "@/components/site/sections";
import { Btn, Eyebrow, Title, rv } from "@/components/site/ui";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("pets", "/pets");
}

const SPECIES = ["dog", "cat", "bird", "rabbit", "fish", "other"] as const;

export default async function PetsPage() {
  const { lang, dict } = await site();
  const p = dict.pets;

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.pets, "/pets")]} />
      <Block id="pets.hero">
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} em={p.hero.titleEm} lead={p.hero.lead}>
        <div className="btn-row">
          <Btn lang={lang} href="/app-screens#try-Species" arrow>
            {dict.common.tryDemo}
          </Btn>
          <Btn lang={lang} href="/stories" variant="ghost">
            {p.hero.secondary}
          </Btn>
        </div>
      </PageHero>
      </Block>

      <Block id="pets.grid">
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap grid-3">
          {SPECIES.map((k) => (
            <SpeciesCard key={k} kind={k === "other" ? "turtle" : k} item={dict.species.items[k]} />
          ))}
        </div>
      </section>
      </Block>

      <Block id="pets.adapt">
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div className="head">
            <div {...rv}>
              <Eyebrow>{p.adapt.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={p.adapt.title} em={p.adapt.titleEm} />
            </div>
          </div>
          <Steps lang={lang} items={p.adapt.items} />
        </div>
      </section>
      </Block>

      <Block id="pets.cta">
      <CtaBand lang={lang} title={p.cta.title} em={p.cta.titleEm} body={p.cta.body} />
      </Block>
    </>
  );
}
