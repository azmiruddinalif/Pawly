import type { ReactNode } from "react";
import Block from "@/components/site/Block";
import PawlyChat from "@/components/site/PawlyChat";
import ScrollEffects from "@/components/site/ScrollEffects";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import Tracker from "@/components/site/Tracker";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import { organizationLd, websiteLd } from "@/lib/structured-data";

/** Public site chrome: header, footer, scroll effects and CTA click tracking. */
export default async function SiteChrome({ children }: { children: ReactNode }) {
  const dict = await site();
  return (
    <>
      <JsonLd data={[organizationLd(dict), websiteLd(dict)]} />
      <div className="site-root">
        <ScrollEffects />
        <Tracker />
        <SiteHeader nav={dict.nav} demo={dict.demo.eyebrow} />
        <main id="main">{children}</main>
        <SiteFooter dict={dict} />
        <Block id="site.chat">
          <PawlyChat copy={dict.chat} faq={dict.faq} species={dict.species.strip} />
        </Block>
      </div>
    </>
  );
}
