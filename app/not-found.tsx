import Link from "next/link";
import SiteChrome from "@/components/site/SiteChrome";
import { site } from "@/lib/i18n/page";

export default async function NotFound() {
  const { dict } = await site();
  return (
    <SiteChrome>
      <div className="nf">
        <p className="eyebrow">404</p>
        <h1 className="display-xl">{dict.notFound.title}</h1>
        <p className="lead">{dict.notFound.body}</p>
        <Link className="btn btn-gold" href="/">
          {dict.common.backHome}
        </Link>
      </div>
    </SiteChrome>
  );
}
