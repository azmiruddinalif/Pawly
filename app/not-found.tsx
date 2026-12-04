import Link from "next/link";
import SiteChrome from "@/components/site/SiteChrome";
import { site } from "@/lib/site";
// The 404 page sits outside the (site) route group, so it loads the site styles itself.
import "./(site)/site.css";

export default async function NotFound() {
  const dict = await site();
  return (
    <SiteChrome>
      <div className="nf">
        <p className="nf-code" aria-hidden="true">
          404
        </p>
        <h1 className="display-xl">{dict.notFound.title}</h1>
        <p className="lead">{dict.notFound.body}</p>
        <Link className="btn btn-gold" href="/">
          {dict.common.backHome}
        </Link>
      </div>
    </SiteChrome>
  );
}
