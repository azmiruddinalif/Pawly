"use client";

import { useOptimistic, useState, useTransition } from "react";
import { setBlockVisible } from "@/app/admin/actions";

/** Show/hide switch for one page section. Flips instantly, then saves. */
export default function BlockToggle({ id, label, visible }: { id: string; label: string; visible: boolean }) {
  const [saved, setSaved] = useState(visible);
  const [shown, setShown] = useOptimistic(saved);
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const toggle = () =>
    start(async () => {
      const next = !shown;
      setShown(next);
      setError("");
      const res = await setBlockVisible(id, next);
      if (res.error) setError(res.error);
      else setSaved(next);
    });

  return (
    <span className="adm-toggle-wrap">
      {error ? <span className="adm-error">{error}</span> : null}
      <span className={`adm-state ${shown ? "" : "is-off"}`}>{shown ? "Visible" : "Hidden"}</span>
      <button
        type="button"
        role="switch"
        aria-checked={shown}
        aria-label={`Show ${label}`}
        className="adm-switch"
        onClick={toggle}
        disabled={pending}
      >
        <span aria-hidden="true" />
      </button>
    </span>
  );
}
