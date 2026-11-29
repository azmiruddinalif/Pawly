import Link from "next/link";
import { Suspense } from "react";
import AdminShell, { AdminLoading } from "@/components/admin/AdminShell";
import { CTA, readAnalytics, type CtaId } from "@/lib/analytics";
import { requireAdmin } from "@/lib/auth";
import { readOverrides, SECTIONS } from "@/lib/content";

const IDS = Object.keys(CTA) as CtaId[];
const sum = (c: Partial<Record<CtaId, number>> | undefined) => IDS.reduce((n, id) => n + (c?.[id] ?? 0), 0);
const fmt = (n: number) => n.toLocaleString("en-US");

function lastDays(n: number) {
  const out: string[] = [];
  const d = new Date();
  for (let i = n - 1; i >= 0; i--) out.push(new Date(d.getTime() - i * 86_400_000).toISOString().slice(0, 10));
  return out;
}

async function Overview() {
  await requireAdmin();
  const [a, overrides] = await Promise.all([readAnalytics(), readOverrides()]);

  const total = sum(a.totals);
  const days = lastDays(14);
  const series = days.map((d) => ({ d, n: sum(a.byDay[d]) }));
  const week = series.slice(-7).reduce((n, x) => n + x.n, 0);
  const prevWeek = series.slice(0, 7).reduce((n, x) => n + x.n, 0);
  const max = Math.max(1, ...series.map((x) => x.n));
  const pages = Object.entries(a.byPage)
    .map(([path, c]) => ({ path, c, n: sum(c) }))
    .sort((x, y) => y.n - x.n);
  const edited = SECTIONS.map((s) => ({ ...s, n: Object.keys(overrides).filter((k) => k.startsWith(`${s.key}.`)).length })).filter((s) => s.n);

  return (
    <AdminShell active="overview">
      <header className="adm-head">
        <div>
          <h1>Download clicks</h1>
          <p className="adm-muted">Clicks on “Get the app”, App Store and Google Play buttons across the site.</p>
        </div>
      </header>

      <section className="adm-tiles" aria-label="Totals">
        <div className="adm-tile is-main">
          <span>All download clicks</span>
          <b>{fmt(total)}</b>
          <small>
            {fmt(week)} in the last 7 days
            {prevWeek ? ` · ${week >= prevWeek ? "+" : ""}${Math.round(((week - prevWeek) / prevWeek) * 100)}% vs the week before` : ""}
          </small>
        </div>
        {IDS.map((id) => (
          <div key={id} className="adm-tile">
            <span>{CTA[id]}</span>
            <b>{fmt(a.totals[id] ?? 0)}</b>
            <small>{total ? Math.round(((a.totals[id] ?? 0) / total) * 100) : 0}% of clicks</small>
          </div>
        ))}
      </section>

      <section className="adm-card">
        <div className="adm-card-head">
          <h2>Last 14 days</h2>
          <span className="adm-muted">Clicks per day</span>
        </div>
        <div className="adm-bars" role="img" aria-label={`Daily download clicks: ${series.map((x) => `${x.d} ${x.n}`).join(", ")}`}>
          {series.map((x) => (
            <div key={x.d} className="adm-bar" tabIndex={0}>
              <span className="adm-bar-tip">
                <b>{fmt(x.n)}</b> {x.n === 1 ? "click" : "clicks"}
                <br />
                {new Date(`${x.d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}
              </span>
              <span className="adm-bar-fill" style={{ height: `${(x.n / max) * 100}%` }} />
              <span className="adm-bar-x">{Number(x.d.slice(8))}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="adm-grid-2">
        <section className="adm-card">
          <div className="adm-card-head">
            <h2>By page</h2>
          </div>
          {pages.length ? (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    {IDS.map((id) => (
                      <th key={id} className="num">
                        {CTA[id]}
                      </th>
                    ))}
                    <th className="num">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {pages.map((p) => (
                    <tr key={p.path}>
                      <td>
                        <code>{p.path}</code>
                      </td>
                      {IDS.map((id) => (
                        <td key={id} className="num">
                          {fmt(p.c[id] ?? 0)}
                        </td>
                      ))}
                      <td className="num">
                        <b>{fmt(p.n)}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="adm-empty">No clicks yet. They appear here as soon as visitors tap a download button.</p>
          )}
        </section>

        <section className="adm-card">
          <div className="adm-card-head">
            <h2>Recent clicks</h2>
          </div>
          {a.recent.length ? (
            <ul className="adm-list">
              {a.recent.slice(0, 10).map((r, i) => (
                <li key={i}>
                  <span>
                    <b>{CTA[r.id]}</b> <code>{r.path}</code>
                  </span>
                  <time dateTime={r.at}>
                    {new Date(r.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </time>
                </li>
              ))}
            </ul>
          ) : (
            <p className="adm-empty">Nothing yet.</p>
          )}
        </section>
      </div>

      <section className="adm-card">
        <div className="adm-card-head">
          <h2>Edited content</h2>
          <span className="adm-muted">{Object.keys(overrides).length} texts changed from the original</span>
        </div>
        {edited.length ? (
          <ul className="adm-list">
            {edited.map((s) => (
              <li key={s.key}>
                <Link href={`/admin/content/${s.key}`}>{s.label}</Link>
                <span className="adm-muted">{s.n} edited</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="adm-empty">The site still uses the original text. Pick a section on the left to edit it.</p>
        )}
      </section>
    </AdminShell>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Overview />
    </Suspense>
  );
}
