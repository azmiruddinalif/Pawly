import { PawPrint } from "lucide-react";
import Link from "next/link";
import PetIcon from "@/components/ui/PetIcon";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

export default function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const L = (p: string) => localePath(lang, p);
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Link href={L("/")} className="brand" aria-label="Pawly">
              <span className="brand-mark">
                <PawPrint size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              Pawly
            </Link>
            <p className="body" style={{ maxWidth: 340 }}>
              {f.tagline}
            </p>
            <div className="pet-stack" aria-hidden="true">
              {["dog", "cat", "bird", "rabbit", "fish", "turtle"].map((k) => (
                <span key={k} style={{ width: 42, height: 42 }}>
                  <PetIcon kind={k} size={18} color="currentColor" />
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2>{f.product}</h2>
            <ul>
              <li><Link href={L("/features")}>{f.links.features}</Link></li>
              <li><Link href={L("/pets")}>{f.links.pets}</Link></li>
              <li><Link href={L("/app-screens")}>{f.links.screens}</Link></li>
              <li><Link href={L("/pricing")}>{f.links.pricing}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{f.people}</h2>
            <ul>
              <li><Link href={L("/stories")}>{f.links.stories}</Link></li>
              <li><Link href={L("/vets")}>{f.links.vets}</Link></li>
              <li><Link href={`${L("/")}#get`}>{f.links.getApp}</Link></li>
            </ul>
          </div>
        </div>
        <div className="ftr-word" aria-hidden="true">
          Pawly
        </div>
        <div className="ftr-bottom">
          <span>{f.rights}</span>
          <span style={{ maxWidth: 640 }}>{f.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
