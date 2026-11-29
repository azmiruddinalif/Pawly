"use client";

import { RotateCcw, Search } from "lucide-react";
import { useActionState, useMemo, useState } from "react";
import { saveSection, type FormState } from "@/app/admin/actions";
import type { Field } from "@/lib/content";

const words = (k: string) =>
  /^\d+$/.test(k)
    ? `#${Number(k) + 1}`
    : k.replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

/** "home.hero.titleEm" -> group "Hero", label "Title em" */
function describe(path: string) {
  const parts = path.split(".").slice(1);
  const group = parts.length > 1 ? words(parts[0]) : "General";
  const label = (parts.length > 1 ? parts.slice(1) : parts).map(words).join(" › ");
  return { group, label };
}

function FieldInput({ field }: { field: Field }) {
  const [value, setValue] = useState(field.value);
  const changed = value !== field.original;
  const long = field.original.length > 70 || field.original.includes("\n");
  const { label } = describe(field.path);
  const id = `f-${field.path}`;

  return (
    <div className={`adm-field ${changed ? "is-changed" : ""}`}>
      <div className="adm-field-top">
        <label htmlFor={id}>{label}</label>
        {changed ? (
          <button type="button" className="adm-link" onClick={() => setValue(field.original)} title={field.original}>
            <RotateCcw size={12} aria-hidden="true" /> Original
          </button>
        ) : null}
      </div>
      {long ? (
        <textarea id={id} name={field.path} value={value} onChange={(e) => setValue(e.target.value)} rows={Math.min(6, Math.ceil(value.length / 80) + 1)} />
      ) : (
        <input id={id} name={field.path} value={value} onChange={(e) => setValue(e.target.value)} />
      )}
    </div>
  );
}

export default function SectionForm({ section, fields }: { section: string; fields: Field[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveSection, {});
  const [q, setQ] = useState("");

  const groups = useMemo(() => {
    const map = new Map<string, Field[]>();
    for (const f of fields) {
      const { group } = describe(f.path);
      map.set(group, [...(map.get(group) ?? []), f]);
    }
    return [...map];
  }, [fields]);

  const needle = q.trim().toLowerCase();
  const visible = (f: Field) => !needle || f.value.toLowerCase().includes(needle) || f.path.toLowerCase().includes(needle);

  return (
    <form action={action} className="adm-editor">
      <input type="hidden" name="__section" value={section} />
      <div className="adm-search">
        <Search size={16} aria-hidden="true" />
        <input type="search" placeholder="Find text in this section" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find text" />
      </div>

      {groups.map(([group, list]) => {
        const shown = list.filter(visible);
        return (
          <fieldset key={group} className="adm-card adm-group" hidden={shown.length === 0}>
            <legend>{group}</legend>
            {list.map((f) => (
              <div key={f.path} hidden={!visible(f)}>
                <FieldInput field={f} />
              </div>
            ))}
          </fieldset>
        );
      })}

      <div className="adm-savebar">
        <span role="status" className={state.error ? "adm-error" : "adm-muted"}>
          {state.error ?? "Changes go live on the site as soon as you save."}
        </span>
        <button type="submit" className="adm-btn" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
