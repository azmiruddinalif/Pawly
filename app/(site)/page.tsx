import Block from "@/components/site/Block";
import ModeSwitch from "@/components/app/ModeSwitch";
import { Bell, Droplets, Lock, ShieldCheck } from "lucide-react";
import TryApp from "@/components/app/TryApp";
import JsonLd from "@/components/seo/JsonLd";
import OrbitStage from "@/components/site/OrbitStage";
import { CtaBand, FaqList, SpeciesCard, Steps } from "@/components/site/sections";
import { ArrowLink, Btn, Checks, Eyebrow, Phone, Title, demoHref, rv } from "@/components/site/ui";
import PetIcon from "@/components/ui/PetIcon";
import { formatNumber } from "@/lib/format";
import { pageMetadata, site } from "@/lib/site";
import { appLd, faqLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("home", "/");
}

const SPECIES = ["dog", "cat", "bird", "rabbit", "fish", "other"] as const;
const MARQUEE = ["dog", "cat", "bird", "rabbit", "fish", "turtle", "rabbit", "other"];

export default async function HomePage() {
  const dict = await site();
  const h = dict.home;

  const faqs = dict.faq.slice(0, 5);

  return (
    <>
      <JsonLd data={[appLd(dict), faqLd(faqs)]} />
      <Block id="home.hero">
      {/* ---------- Hero: centered copy, phone in an orbit of pets ---------- */}
      <section className="hero hero-center">
        <div className="glow glow-teal" style={{ width: 720, height: 520, left: "50%", top: "40%", translate: "-50% 0" }} aria-hidden="true" />
        <div className="wrap rel">
          <div className="hero-copy">
            <div {...rv}>
              <Eyebrow>{h.hero.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title as="h1" size="display-xl" text={h.hero.title} em={h.hero.titleEm} />
            </div>
            <p className="lead" {...rv}>
              {h.hero.lead}
            </p>
            <div className="btn-row" {...rv}>
              <Btn href="#get">
                {dict.common.getApp}
              </Btn>
              <Btn href="/demo" variant="ghost">
                {dict.common.tryDemo}
              </Btn>
            </div>
          </div>

          <OrbitStage label={dict.species.strip.join(", ")}>
            <Phone name="Home" width={290} href={demoHref("Home")} label={`${dict.demo.openIn} ${dict.screens.Home}`} />
          </OrbitStage>
        </div>
      </section>
      </Block>

      <Block id="home.marquee">
      {/* ---------- Species marquee ---------- */}
      <div className="marquee" aria-label={dict.species.strip.join(", ")}>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((g) => (
            <div key={g} className="marquee-group">
              {dict.species.strip.map((name, i) => (
                <span key={name} className="marquee-item">
                  <PetIcon kind={MARQUEE[i]} size={22} color="currentColor" />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      </Block>

      <Block id="home.steps">
      {/* ---------- Steps ---------- */}
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div className="head">
            <div {...rv}>
              <Eyebrow>{h.steps.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={h.steps.title} em={h.steps.titleEm} />
            </div>
          </div>
          <Steps items={h.steps.items} />
        </div>
      </section>
      </Block>

      <Block id="home.splits">
      {/* ---------- Feature splits ---------- */}
      {h.splits.map((s, i) => (
        <section key={s.eyebrow} className="section-sm">
          <div className={`wrap split ${i % 2 ? "flip" : ""}`}>
            <div className="split-copy">
              <span className="split-num" {...rv}>
                {formatNumber(0)}
                {formatNumber(i + 1)} / {formatNumber(0)}
                {formatNumber(h.splits.length)}
              </span>
              <div {...rv}>
                <Eyebrow>{s.eyebrow}</Eyebrow>
              </div>
              <div {...rv}>
                <Title text={s.title} size="display" />
              </div>
              <p className="lead" {...rv}>
                {s.body}
              </p>
              <div {...rv}>
                <Checks items={s.points} />
              </div>
              <div {...rv}>
                <ArrowLink href={demoHref(s.screen)}>
                  {dict.common.seeInApp}
                </ArrowLink>
              </div>
            </div>
            <div className="stage" {...rv}>
              <div className="stage-ring" aria-hidden="true" />
              <Phone
                name={s.screen}
               
                width={290}
                href={demoHref(s.screen)}
                label={`${dict.demo.openIn} ${dict.screens[s.screen]}`}
              />
            </div>
          </div>
        </section>
      ))}
      </Block>

      <Block id="home.bento">
      {/* ---------- Bento ---------- */}
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div className="head center">
            <div {...rv}>
              <Eyebrow>{h.bento.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={h.bento.title} em={h.bento.titleEm} />
            </div>
          </div>
          <div className="bento">
            <article className="card card-hover b-a" {...rv}>
              <div style={{ display: "grid", gap: 12, maxWidth: 460 }}>
                <h3 className="display-sm">{h.bento.reminders.title}</h3>
                <p className="body">{h.bento.reminders.body}</p>
              </div>
              <div style={{ display: "grid", gap: 10, maxWidth: 420 }}>
                <div className="mini-note">
                  <span className="icon-box">
                    <Bell size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{h.bento.reminders.n1t}</b>
                    <small>{h.bento.reminders.n1s}</small>
                  </span>
                </div>
                <div className="mini-note" style={{ marginLeft: 28 }}>
                  <span className="icon-box">
                    <Droplets size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{h.bento.reminders.n2t}</b>
                    <small>{h.bento.reminders.n2s}</small>
                  </span>
                </div>
              </div>
            </article>
            <article className="card card-hover b-b" {...rv}>
              <div style={{ display: "grid", gap: 12 }}>
                <h3 className="display-sm">{h.bento.record.title}</h3>
                <p className="body">{h.bento.record.body}</p>
              </div>
              <ul className="tl">
                {h.bento.record.rows.map((r) => (
                  <li key={r.label}>
                    <span>{r.label}</span>
                    <span>{r.date}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="card card-hover b-c" {...rv}>
              <div style={{ display: "grid", gap: 12 }}>
                <h3 className="display-sm">{h.bento.vets.title}</h3>
                <p className="body">{h.bento.vets.body}</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {h.bento.vets.chips.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
            </article>
            <article className="card card-hover b-d" {...rv}>
              <div style={{ display: "grid", gap: 12 }}>
                <h3 className="display-sm">{h.bento.many.title}</h3>
                <p className="body">{h.bento.many.body}</p>
              </div>
              <div className="pet-stack" aria-hidden="true">
                {["dog", "bird", "fish", "cat"].map((k) => (
                  <span key={k}>
                    <PetIcon kind={k} size={22} color="currentColor" />
                  </span>
                ))}
              </div>
            </article>
            <article className="card card-hover b-e" {...rv}>
              <div style={{ display: "grid", gap: 12 }}>
                <h3 className="display-sm">{h.bento.privacy.title}</h3>
                <p className="body">{h.bento.privacy.body}</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="chip">
                  <Lock size={13} aria-hidden="true" />
                  {h.bento.privacy.chips[0]}
                </span>
                <span className="chip">
                  <ShieldCheck size={13} aria-hidden="true" />
                  {h.bento.privacy.chips[1]}
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>
      </Block>

      <Block id="home.stats">
      {/* ---------- Stats ---------- */}
      <section className="section-sm hairline-top" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="wrap stats">
          {h.stats.map((s) => (
            <div key={s.label} className="stat" {...rv}>
              {/* The count-up animation rewrites this text, sometimes before hydration. */}
              <span className="stat-num" data-count={s.value} data-suffix={s.suffix} suppressHydrationWarning>
                {formatNumber(s.value) + s.suffix}
              </span>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      </Block>

      <Block id="home.demo">
      {/* ---------- Live demo ---------- */}
      <TryApp labels={dict.demo} titles={dict.screens} fullLabel={dict.demoPage.openFull} />
      </Block>

      <Block id="home.pets">
      {/* ---------- Pets ---------- */}
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: 24 }}>
            <div className="head">
              <div {...rv}>
                <Eyebrow>{h.pets.eyebrow}</Eyebrow>
              </div>
              <div {...rv}>
                <Title text={h.pets.title} em={h.pets.titleEm} />
              </div>
              <p className="lead" {...rv}>
                {h.pets.lead}
              </p>
            </div>
            <div {...rv}>
              <Btn href="/pets" variant="ghost" arrow>
                {h.pets.cta}
              </Btn>
            </div>
          </div>
          <div className="rail-wrap"><div className="grid-3 rail">
            {SPECIES.map((k, i) => (
              <SpeciesCard key={k} index={i} item={dict.species.items[k]} />
            ))}
          </div>
          </div>
        </div>
      </section>
      </Block>

      <Block id="home.stories">
      {/* ---------- Stories ---------- */}
      <section className="section-sm">
        <div className="wrap" style={{ display: "grid", gap: 48 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: 24 }}>
            <div className="head">
              <div {...rv}>
                <Eyebrow>{h.stories.eyebrow}</Eyebrow>
              </div>
              <div {...rv}>
                <Title text={h.stories.title} em={h.stories.titleEm} />
              </div>
            </div>
            <div {...rv}>
              <ArrowLink href="/stories">
                {h.stories.all}
              </ArrowLink>
            </div>
          </div>
          <div className="rail-wrap"><div className="grid-3 rail">
            {[0, 2, 3].map((i) => {
              const s = dict.stories.items[i];
              return (
                <article key={i} className="card card-hover story" {...rv}>
                  <div className="story-person">
                    <span className="monogram" aria-hidden="true">
                      {s.name.charAt(0)}
                    </span>
                    <span>
                      <b>{s.name}</b>
                      <small>{s.role}</small>
                    </span>
                  </div>
                  <h3 className="display-sm">{s.title}</h3>
                  <p className="body">{s.body}</p>
                  <ArrowLink href={`/stories#story-${i + 1}`}>
                    {dict.common.readStory}
                  </ArrowLink>
                </article>
              );
            })}
          </div>
          </div>
        </div>
      </section>
      </Block>

      <Block id="home.vets">
      {/* ---------- For vets ---------- */}
      <section className="section">
        <div className="wrap split">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{h.vets.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={h.vets.title} />
            </div>
            <p className="lead" {...rv}>
              {h.vets.body}
            </p>
            <div {...rv}>
              <Checks items={h.vets.points} />
            </div>
            <div {...rv}>
              <Btn href="/vets" variant="ghost" arrow>
                {h.vets.cta}
              </Btn>
            </div>
          </div>
          <div {...rv}>
            <ModeSwitch parent={dict.vetsPage.modes.parent} vet={dict.vetsPage.modes.vet} width={280} />
          </div>
        </div>
      </section>
      </Block>

      <Block id="home.faq">
      {/* ---------- FAQ ---------- */}
      <section className="section-sm">
        <div className="wrap faq-grid">
          <div className="head">
            <div {...rv}>
              <Eyebrow>{h.faq.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={h.faq.title} />
            </div>
            <p className="lead" {...rv}>
              {h.faq.lead}
            </p>
            <div {...rv}>
              <ArrowLink href="/pricing">
                {h.faq.cta}
              </ArrowLink>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
      </Block>

      <Block id="home.cta">
      <CtaBand title={h.cta.title} em={h.cta.titleEm} body={h.cta.body} />
      </Block>
    </>
  );
}
