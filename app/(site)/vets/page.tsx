import Block from "@/components/site/Block";
import {
  BarChart3,
  CalendarClock,
  FileSignature,
  MapPinned,
  MessagesSquare,
  Users,
  type LucideIcon,
} from "lucide-react";
import { VET_FLOWS } from "@/components/app/flows";
import ModeSwitch from "@/components/app/ModeSwitch";
import TryApp from "@/components/app/TryApp";
import OrbitStage from "@/components/site/OrbitStage";
import { CtaBand } from "@/components/site/sections";
import { Btn, Checks, Eyebrow, Phone, Title, rv } from "@/components/site/ui";
import AdminPanel from "@/components/vet/AdminPanel";
import JsonLd from "@/components/seo/JsonLd";
import { formatNumber } from "@/lib/i18n";
import { pageMetadata, site } from "@/lib/i18n/page";
import { breadcrumbLd } from "@/lib/structured-data";

export function generateMetadata() {
  return pageMetadata("vets", "/vets");
}

const CAN_ICONS: LucideIcon[] = [Users, CalendarClock, MessagesSquare, MapPinned, FileSignature, BarChart3];

export default async function VetsPage() {
  const { lang, dict } = await site();
  const v = dict.vetsPage;

  return (
    <>
      <JsonLd data={[breadcrumbLd(dict.meta.titles.vets, "/vets")]} />

      <Block id="vets.hero">
      {/* ---------- Hero ---------- */}
      <section className="hero hero-center">
        <div className="wrap rel">
          <div className="hero-copy">
          <div {...rv}>
            <Eyebrow>{v.hero.eyebrow}</Eyebrow>
          </div>
          <div {...rv}>
            <Title as="h1" size="display-xl" text={v.hero.title} em={v.hero.titleEm} />
          </div>
          <p className="lead" {...rv}>
            {v.hero.lead}
          </p>
          <div className="btn-row" {...rv}>
            <Btn lang={lang} href="#try-vet" arrow>
              {dict.vetDemo.title}
            </Btn>
            <Btn lang={lang} href="#admin" variant="ghost">
              {v.admin.eyebrow}
            </Btn>
          </div>
          </div>
          <OrbitStage label={v.hero.eyebrow}>
            <Phone name="VetToday" lang={lang} width={290} href="#try-VetToday" label={`${dict.vetDemo.openIn} ${dict.screens.VetToday}`} />
          </OrbitStage>
        </div>
      </section>
      </Block>

      <Block id="vets.modes">
      {/* ---------- One app, two modes ---------- */}
      <section className="section">
        <div className="wrap split">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{v.modes.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.modes.title} em={v.modes.titleEm} size="display" />
            </div>
            <p className="lead" {...rv}>
              {v.modes.lead}
            </p>
            <div className="mode-steps">
              {v.modes.steps.map((step, i) => (
                <div key={step.title} className="mode-step" {...rv}>
                  <span>
                    {formatNumber(lang, 0)}
                    {formatNumber(lang, i + 1)}
                  </span>
                  <b>{step.title}</b>
                  <small>{step.body}</small>
                </div>
              ))}
            </div>
          </div>
          <div {...rv}>
            <ModeSwitch parent={v.modes.parent} vet={v.modes.vet} width={290} />
          </div>
        </div>
      </section>
      </Block>

      <Block id="vets.can">
      {/* ---------- What vets can do ---------- */}
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 56 }}>
          <div className="head center">
            <div {...rv}>
              <Eyebrow>{v.can.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.can.title} em={v.can.titleEm} />
            </div>
            <p className="lead" {...rv}>
              {v.can.lead}
            </p>
          </div>
          <div className="grid-3">
            {v.can.items.map((item, i) => {
              const Icon = CAN_ICONS[i];
              return (
                <article key={item.title} className="card card-hover" style={{ padding: 28, display: "grid", gap: 14, alignContent: "start" }} {...rv}>
                  <span className="icon-box">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="h3" style={{ fontSize: 18 }}>
                    {item.title}
                  </h3>
                  <p className="body">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      </Block>

      <Block id="vets.admin">
      {/* ---------- Admin panel ---------- */}
      <section id="admin" className="section-sm">
        <div className="wrap" style={{ display: "grid", gap: 40 }}>
          <div className="head center">
            <div {...rv}>
              <Eyebrow>{v.admin.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.admin.title} em={v.admin.titleEm} />
            </div>
            <p className="lead" {...rv}>
              {v.admin.lead}
            </p>
          </div>
          <AdminPanel />
        </div>
      </section>
      </Block>

      <Block id="vets.schedule">
      {/* ---------- Scheduling ---------- */}
      <section className="section">
        <div className="wrap split">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{v.schedule.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.schedule.title} em={v.schedule.titleEm} size="display" />
            </div>
            <ol className="steps-list">
              {v.schedule.steps.map((s, i) => (
                <li key={s.title} {...rv}>
                  <span className="steps-num">
                    {formatNumber(lang, 0)}
                    {formatNumber(lang, i + 1)}
                  </span>
                  <span>
                    <b>{s.title}</b>
                    <small>{s.body}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="phone-pair" {...rv}>
            <figure>
              <Phone name="VetSchedule" lang={lang} width={230} href="#try-VetSchedule" label={dict.screens.VetSchedule} />
              <figcaption>{v.schedule.vetCaption}</figcaption>
            </figure>
            <figure>
              <Phone name="ChatSlots" lang={lang} width={230} href="#try-ChatSlots" label={dict.screens.ChatSlots} />
              <figcaption>{v.schedule.parentCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      </Block>

      <Block id="vets.profile">
      {/* ---------- Profile ---------- */}
      <section className="section-sm">
        <div className="wrap split flip">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{v.profile.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.profile.title} size="display" />
            </div>
            <p className="lead" {...rv}>
              {v.profile.lead}
            </p>
            <div {...rv}>
              <Checks items={v.profile.points} />
            </div>
          </div>
          <div className="phone-pair" {...rv}>
            <figure>
              <Phone name="VetProfileEdit" lang={lang} width={230} href="#try-VetProfileEdit" label={dict.screens.VetProfileEdit} />
              <figcaption>{v.profile.editCaption}</figcaption>
            </figure>
            <figure>
              <Phone name="VetProfile" lang={lang} width={230} href="#try-VetProfile" label={dict.screens.VetProfile} />
              <figcaption>{v.profile.publicCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      </Block>

      <Block id="vets.demo">
      {/* ---------- Vet mode demo ---------- */}
      <TryApp lang={lang} labels={dict.vetDemo} titles={dict.screens} flows={VET_FLOWS} id="try-vet" />
      </Block>

      <Block id="vets.clinic">
      {/* ---------- Clinics ---------- */}
      <section className="section-sm">
        <div className="wrap split">
          <div className="split-copy">
            <div {...rv}>
              <Eyebrow>{v.clinic.eyebrow}</Eyebrow>
            </div>
            <div {...rv}>
              <Title text={v.clinic.title} />
            </div>
            <p className="lead" {...rv}>
              {v.clinic.lead}
            </p>
          </div>
          <div {...rv}>
            <Checks items={v.clinic.points} />
          </div>
        </div>
      </section>
      </Block>

      <Block id="vets.cta">
      <CtaBand lang={lang} title={v.cta.title} em={v.cta.titleEm} body={v.cta.body}>
        <div className="btn-row">
          <a className="btn btn-gold" href="mailto:hello@pawly.example">
            {dict.common.talkToUs}
          </a>
          <Btn lang={lang} href="/pricing" variant="ghost">
            {dict.nav.pricing}
          </Btn>
        </div>
      </CtaBand>
      </Block>
    </>
  );
}
