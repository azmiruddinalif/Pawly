import Link from "next/link";
import PetIcon from "@/components/ui/PetIcon";
import type { Dictionary } from "@/lib/copy";
import Logo from "./Logo";

export default function SiteFooter({ dict }: { dict: Dictionary }) {
  const f = dict.footer;
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Link href="/" className="brand">
              <Logo on="light" height={34} />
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
              <li><Link href="/features">{f.links.features}</Link></li>
              <li><Link href="/pets">{f.links.pets}</Link></li>
              <li><Link href="/app-screens">{f.links.screens}</Link></li>
              <li><Link href="/pricing">{f.links.pricing}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{f.people}</h2>
            <ul>
              <li><Link href="/stories">{f.links.stories}</Link></li>
              <li><Link href="/vets">{f.links.vets}</Link></li>
              <li><Link href="/#get">{f.links.getApp}</Link></li>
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
