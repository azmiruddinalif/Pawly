import { ExternalLink, PenLine } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import AdminShell, { AdminLoading } from "@/components/admin/AdminShell";
import BlockToggle from "@/components/admin/BlockToggle";
import { requireAdmin } from "@/lib/auth";
import { PAGE_BLOCKS } from "@/lib/blocks";
import { readHidden } from "@/lib/content";

async function Sections() {
  await requireAdmin();
  const hidden = new Set<string>(await readHidden());

  return (
    <AdminShell active="sections">
      <header className="adm-head">
        <div>
          <h1>Page sections</h1>
          <p className="adm-muted">
            Show or hide whole sections on each page. Changes go live right away, and hidden sections keep their text.
          </p>
        </div>
        <span className="adm-muted">{hidden.size} hidden</span>
      </header>

      {PAGE_BLOCKS.map((page) => {
        const off = page.blocks.filter((b) => hidden.has(b.id)).length;
        return (
          <section key={page.page} className="adm-card">
            <div className="adm-card-head">
              <h2>{page.label}</h2>
              <span className="adm-row-links">
                {off ? <span className="adm-muted">{off} hidden</span> : null}
                <Link href={page.path} target="_blank" className="adm-link">
                  <ExternalLink size={13} aria-hidden="true" /> {page.path}
                </Link>
              </span>
            </div>
            <ul className="adm-blocks">
              {page.blocks.map((b, i) => (
                <li key={b.id} className={hidden.has(b.id) ? "is-off" : ""}>
                  <span className="adm-block-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="adm-grow">
                    <b>{b.label}</b>
                    <small>{b.hint}</small>
                  </span>
                  <Link href={`/admin/content/${b.content}`} className="adm-link">
                    <PenLine size={13} aria-hidden="true" /> Edit text
                  </Link>
                  <BlockToggle id={b.id} label={`${page.label}: ${b.label}`} visible={!hidden.has(b.id)} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </AdminShell>
  );
}

export default function SectionsPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Sections />
    </Suspense>
  );
}
