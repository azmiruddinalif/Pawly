import { BarChart3, ExternalLink, FileText, LayoutList, LogOut } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import { SECTIONS } from "@/lib/content";
import Logo from "@/components/site/Logo";

/** Sidebar + main area for signed-in admin pages. */
export default function AdminShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="adm-brand">
          <Logo on="light" height={28} />
          <span className="adm-tag">Admin</span>
        </div>
        <nav aria-label="Admin">
          <Link href="/admin" aria-current={active === "overview" ? "page" : undefined}>
            <BarChart3 size={16} aria-hidden="true" /> Download clicks
          </Link>
          <Link href="/admin/sections" aria-current={active === "sections" ? "page" : undefined}>
            <LayoutList size={16} aria-hidden="true" /> Page sections
          </Link>
          <p className="adm-side-label">
            <FileText size={14} aria-hidden="true" /> Edit text
          </p>
          {SECTIONS.map((s) => (
            <Link key={s.key} href={`/admin/content/${s.key}`} aria-current={active === s.key ? "page" : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="adm-side-foot">
          <Link href="/" target="_blank">
            <ExternalLink size={15} aria-hidden="true" /> View site
          </Link>
          <form action={logout}>
            <button type="submit">
              <LogOut size={15} aria-hidden="true" /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="adm-main">{children}</div>
    </div>
  );
}

export function AdminLoading() {
  return (
    <div className="adm-loading" aria-busy="true">
      Loading…
    </div>
  );
}
