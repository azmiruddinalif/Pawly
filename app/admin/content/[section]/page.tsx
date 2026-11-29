import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminShell, { AdminLoading } from "@/components/admin/AdminShell";
import SectionForm from "@/components/admin/SectionForm";
import { resetSection } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { isSection, readOverrides, sectionFields, SECTIONS } from "@/lib/content";

/** Short fingerprint of the current values. */
function version(fields: { value: string }[]) {
  let h = 0;
  for (const f of fields) for (let i = 0; i < f.value.length; i++) h = (h * 31 + f.value.charCodeAt(i)) | 0;
  return String(h);
}

async function Editor({ params, searchParams }: PageProps<"/admin/content/[section]">) {
  await requireAdmin();
  const { section } = await params;
  if (!isSection(section)) notFound();
  const { reset, saved } = await searchParams;
  const info = SECTIONS.find((s) => s.key === section)!;
  const fields = sectionFields(section, await readOverrides());
  const edited = fields.filter((f) => f.value !== f.original).length;

  return (
    <AdminShell active={section}>
      <header className="adm-head">
        <div>
          <h1>{info.label}</h1>
          <p className="adm-muted">{info.hint}</p>
        </div>
        {edited ? (
          <form action={resetSection}>
            <input type="hidden" name="__section" value={section} />
            <button type="submit" className="adm-btn ghost">
              Restore original text ({edited})
            </button>
          </form>
        ) : null}
      </header>
      {reset ? <p className="adm-ok">This section is back to the original text. The site is updated.</p> : null}
      {typeof saved === "string" ? (
        <p className="adm-ok" role="status">
          {saved === "0" ? "No changes to save." : `Saved ${saved} change${saved === "1" ? "" : "s"}. The site is updated.`}
        </p>
      ) : null}
      {/* Remount when saved values change (e.g. after a restore) so inputs show what is live. */}
      <SectionForm key={version(fields)} section={section} fields={fields} />
    </AdminShell>
  );
}

export default function ContentPage(props: PageProps<"/admin/content/[section]">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Editor {...props} />
    </Suspense>
  );
}
