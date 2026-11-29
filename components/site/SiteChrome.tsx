import type { ReactNode } from "react";
import ScrollEffects from "@/components/site/ScrollEffects";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import Tracker from "@/components/site/Tracker";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/lib/i18n/page";
import { organizationLd, websiteLd } from "@/lib/structured-data";

/** Public site chrome: header, footer, scroll effects and CTA click tracking. */
export default async function SiteChrome({ children }: { children: ReactNode }) {
  const { lang, dict } = await site();
  return (
    <>
      <JsonLd data={[organizationLd(dict), websiteLd(dict)]} />
      <div className="site-root">
        <ScrollEffects />
        <Tracker />
        <SiteHeader lang={lang} nav={dict.nav} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} dict={dict} />
      </div>
    </>
  );
}
