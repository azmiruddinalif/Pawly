"use client";

import { PawPrint, Stethoscope } from "lucide-react";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { SCREENS } from "@/components/screens";
import type { Dictionary } from "@/lib/copy";
import IPhone from "./IPhone";

type Mode = "parent" | "vet";

/** Two apps, one Pawly: switch the phone between the pet parent app and Pawly Vet. */
export default function ModeSwitch({ copy, width = 280 }: { copy: Dictionary["vetsPage"]["modes"]; width?: number }) {
  const [mode, setMode] = useState<Mode>("vet");
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const parentRef = useRef<HTMLButtonElement>(null);
  const vetRef = useRef<HTMLButtonElement>(null);
  const Screen = mode === "vet" ? SCREENS.VetToday : SCREENS.Today;

  // The highlight pill follows the active button's real size, so long labels are always covered.
  useLayoutEffect(() => {
    const el = (mode === "vet" ? vetRef : parentRef).current;
    if (!el) return;
    const measure = () => setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  return (
    <div className="mode-switch">
      <div className="mode-toggle" role="group" aria-label={copy.switchLabel}>
        <span
          className="mode-thumb"
          aria-hidden="true"
          style={thumb ? ({ "--x": `${thumb.x}px`, "--w": `${thumb.w}px` } as CSSProperties) : { opacity: 0 }}
        />
        <button ref={parentRef} type="button" aria-pressed={mode === "parent"} onClick={() => setMode("parent")}>
          <PawPrint size={15} aria-hidden="true" />
          {copy.parent}
        </button>
        <button ref={vetRef} type="button" aria-pressed={mode === "vet"} onClick={() => setMode("vet")}>
          <Stethoscope size={15} aria-hidden="true" />
          {copy.vet}
        </button>
      </div>
      <div className="mode-stage">
        <div className="stage-ring" aria-hidden="true" />
        <IPhone width={width}>
          <div key={mode} className="iphone-anim anim-fade">
            <Screen />
          </div>
        </IPhone>
      </div>
      {/* Both captions share one grid cell, so switching never changes the height. */}
      <div className="mode-notes" aria-live="polite">
        <p aria-hidden={mode !== "parent"}>{copy.parentNote}</p>
        <p aria-hidden={mode !== "vet"}>{copy.vetNote}</p>
      </div>
    </div>
  );
}
