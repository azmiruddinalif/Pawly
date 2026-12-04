import Block from "@/components/site/Block";
import ModeSwitch from "@/components/app/ModeSwitch";
import { Bell, Droplets, Lock, PawPrint, ShieldCheck } from "lucide-react";
import Image from "next/image";
import TryApp from "@/components/app/TryApp";
import JsonLd from "@/components/seo/JsonLd";
import FeatureTour from "@/components/site/FeatureTour";
import { CtaBand, FaqList, SpeciesCard, Steps } from "@/components/site/sections";
import { ArrowLink, Btn, Checks, Phone, Title, demoHref, rv } from "@/components/site/ui";
import PetIcon from "@/components/ui/PetIcon";
import { formatNumber } from "@/lib/format";
import { pageMetadata, site } from "@/lib/site";
import { appLd, faqLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("home", "/");
}

const SPECIES = ["dog", "cat", "bird", "rabbit", "fish", "other"] as const;
const MARQUEE = ["dog", "cat", "bird", "rabbit", "fish", "turtle", "rabbit", "other"];
const two = (n: number) => formatNumber(0) + formatNumber(n);

export default async function HomePage() {
  const dict = await site();
  const h = dict.home;

  const faqs = dict.faq.slice(0, 5);

  return (
    <>
      <JsonLd data={[appLd(dict), faqLd(faqs)]} />
      <Block id="home.hero">
        {/* ---------- Hero: copy on the left, two phones on the right ---------- */}
        <section className="l-hero dark">
          <div className="l-hero-bg" aria-hidden="true" />
          <div className="wrap l-hero-grid">
            <div className="l-hero-copy">
              <div {...rv}>
                <Title as="h1" size="display-xl" text={h.hero.title} em={h.hero.titleEm} />
              </div>
              <p className="lead" {...rv}>
                {h.hero.lead}
              </p>
              <div className="btn-row" {...rv}>
                <Btn href="#get">{dict.common.getApp}</Btn>
                <Btn href="/demo" variant="ghost" arrow>
                  {dict.common.tryDemo}
                </Btn>
              </div>
              <div className="l-proof" {...rv}>
                <span className="l-avatars" aria-hidden="true">
                  {["pet-mishti", "pet-lalu", "pet-tia", "species-rabbit"].map((p) => (
                    <Image key={p} src={`/photos/${p}.jpg`} alt="" width={44} height={44} />
                  ))}
                </span>
                <span className="l-proof-text">{dict.species.strip.slice(0, 5).join(" · ")}</span>
              </div>
            </div>

            <div className="l-art" {...rv}>
              <div className="l-photo">
                <Image src="/photos/hero-cat-woman.jpg" alt="" fill preload sizes="(max-width: 1100px) 80vw, 460px" />
              </div>
              <div className="l-art-phone">
                <Phone name="Today" width={262} href={demoHref("Today")} label={`${dict.demo.openIn} ${dict.screens.Today}`} />
              </div>
              <div className="l-chip is-one">
                <span className="l-chip-icon">
                  <Bell size={16} aria-hidden="true" />
                </span>
                <span>
                  <b>{h.bento.reminders.n1t}</b>
                  <small>{h.bento.reminders.n1s}</small>
                </span>
              </div>
              <div className="l-chip is-two">
                <span className="l-chip-icon">
                  <Droplets size={16} aria-hidden="true" />
                </span>
                <span>
                  <b>{h.bento.reminders.n2t}</b>
                  <small>{h.bento.reminders.n2s}</small>
                </span>
              </div>
              <div className="l-badge" aria-hidden="true">
                <svg className="l-badge-ring" viewBox="0 0 120 120">
                  <defs>
                    <path id="l-badge-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                  </defs>
                  <text>
                    <textPath href="#l-badge-ring" textLength="280" lengthAdjust="spacing">
                      {`${h.hero.eyebrow} • `}
                    </textPath>
                  </text>
                </svg>
                <PawPrint className="l-badge-paw" size={26} strokeWidth={2.2} />
              </div>
            </div>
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
        <section className="section l-steps">
          <div className="wrap l-stack">
            <div className="head">
              <div {...rv}>
                <Title text={h.steps.title} em={h.steps.titleEm} />
              </div>
            </div>
            <Steps items={h.steps.items} />
          </div>
        </section>
      </Block>

      <Block id="home.splits">
        {/* ---------- Features: texts scroll past a pinned phone ---------- */}
        <section className="section l-tour" aria-label={h.splits.map((s) => s.eyebrow).join(", ")}>
          <div className="wrap">
            <FeatureTour
              steps={h.splits.map((s, i) => (
                <div key={s.eyebrow} className="tour-copy">
                  <span className="tour-num">
                    {two(i + 1)} / {two(h.splits.length)}
                  </span>
                  <Title text={s.title} size="display" />
                  <p className="lead">{s.body}</p>
                  <Checks items={s.points} />
                  <ArrowLink href={demoHref(s.screen)}>{dict.common.seeInApp}</ArrowLink>
                </div>
              ))}
              phones={h.splits.map((s) => (
                <Phone key={s.screen} name={s.screen} width={300} href={demoHref(s.screen)} label={`${dict.demo.openIn} ${dict.screens[s.screen]}`} />
              ))}
            />
          </div>
        </section>
      </Block>

      <Block id="home.bento">
        {/* ---------- Bento: colour-coded cards ---------- */}
        <section className="section l-bento">
          <div className="wrap l-stack">
            <div className="head center">
              <div {...rv}>
                <Title text={h.bento.title} em={h.bento.titleEm} />
              </div>
            </div>
            <div className="bento">
              <article className="card card-hover b-a tone-lilac" {...rv}>
                <div className="b-copy" style={{ maxWidth: 460 }}>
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
                <div className="b-copy">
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
              <article className="card card-hover b-c dark" {...rv}>
                <div className="b-copy">
                  <h3 className="display-sm">{h.bento.vets.title}</h3>
                  <p className="body">{h.bento.vets.body}</p>
                </div>
                <div className="chip-row">
                  {h.bento.vets.chips.map((c) => (
                    <span key={c} className="chip">
                      {c}
                    </span>
                  ))}
                </div>
              </article>
              <article className="card card-hover b-d tone-marigold" {...rv}>
                <div className="b-copy">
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
                <div className="b-copy">
                  <h3 className="display-sm">{h.bento.privacy.title}</h3>
                  <p className="body">{h.bento.privacy.body}</p>
                </div>
                <div className="chip-row">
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
        <section className="l-stats dark">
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
        <section className="section l-pets">
          <div className="wrap l-stack">
            <div className="l-head-row">
              <div className="head">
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
            <div className="rail-wrap">
              <div className="grid-3 rail">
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
        <section className="section-sm l-stories">
          <div className="wrap l-stack">
            <div className="l-head-row">
              <div className="head">
                <div {...rv}>
                  <Title text={h.stories.title} em={h.stories.titleEm} />
                </div>
              </div>
              <div {...rv}>
                <ArrowLink href="/stories">{h.stories.all}</ArrowLink>
              </div>
            </div>
            <div className="rail-wrap">
              <div className="grid-3 rail">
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
                      <ArrowLink href={`/stories#story-${i + 1}`}>{dict.common.readStory}</ArrowLink>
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
        <section className="section l-vets dark">
          <div className="wrap split">
            <div className="split-copy">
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
        <section className="section-sm l-faq">
          <div className="wrap faq-grid">
            <div className="head">
              <div {...rv}>
                <Title text={h.faq.title} />
              </div>
              <p className="lead" {...rv}>
                {h.faq.lead}
              </p>
              <div {...rv}>
                <ArrowLink href="/pricing">{h.faq.cta}</ArrowLink>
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
