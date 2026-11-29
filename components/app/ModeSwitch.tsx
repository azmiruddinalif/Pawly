"use client";

import { PawPrint, Stethoscope } from "lucide-react";
import { useState } from "react";
import { SCREENS } from "@/components/screens";
import IPhone from "./IPhone";

/** One Pawly app, two modes: flip the same phone between pet parent mode and vet mode. */
export default function ModeSwitch({ parent, vet, width = 280 }: { parent: string; vet: string; width?: number }) {
  const [mode, setMode] = useState<"parent" | "vet">("vet");
  const Screen = mode === "vet" ? SCREENS.VetToday : SCREENS.Home;

  return (
    <div className="mode-switch">
      <div className="mode-toggle" role="group" aria-label={`${parent} / ${vet}`}>
        <span className="mode-thumb" data-mode={mode} aria-hidden="true" />
        <button type="button" aria-pressed={mode === "parent"} onClick={() => setMode("parent")}>
          <PawPrint size={15} aria-hidden="true" />
          {parent}
        </button>
        <button type="button" aria-pressed={mode === "vet"} onClick={() => setMode("vet")}>
          <Stethoscope size={15} aria-hidden="true" />
          {vet}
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
    </div>
  );
}
