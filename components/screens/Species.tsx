import { Check } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { Body, Button, C, Screen, Steps, Top } from "./kit";

const KINDS = [
  { k: "dog", label: "Dog", bg: C.amberSoft },
  { k: "cat", label: "Cat", bg: "#FBD3C0", on: true },
  { k: "bird", label: "Bird", bg: C.mint, on: true },
  { k: "rabbit", label: "Rabbit", bg: C.lilac },
  { k: "fish", label: "Fish", bg: C.sky, on: true },
  { k: "turtle", label: "Other", bg: "#D8EFD0" },
];

export default function SpeciesScreen() {
  const picked = KINDS.filter((x) => x.on).length;
  return (
    <Screen>
      <Top title="Add your pets" back="AccountReady" />
      <Steps total={4} done={1} />
      <Body gap={14}>
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.2 }}>Which pets do you have?</div>
          <div style={{ fontSize: 15, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>
            Pick all that apply. Each kind gets its own care routine, and you can add more than one of each.
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 12, marginTop: 4 }}>
          {KINDS.map((x) => (
            <div
              key={x.k}
              style={{
                position: "relative",
                height: 116,
                borderRadius: 20,
                background: x.on ? x.bg : C.card,
                border: x.on ? `2px solid ${C.teal}` : `1px solid ${C.line}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <PetIcon kind={x.k} size={32} color={x.on ? C.teal : C.muted} />
              {x.label}
              {x.on ? (
                <span style={{ position: "absolute", top: 10, right: 10, width: 24, height: 24, borderRadius: 12, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Check size={15} color="#fff" strokeWidth={3} aria-hidden="true" />
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </Body>
      <div style={{ padding: "8px 20px 34px", display: "grid", gap: 10 }}>
        <div style={{ textAlign: "center", fontSize: 13, color: C.muted }}>{picked} kinds picked: Cat, Bird and Fish</div>
        <Button to="PetDetails" style={{ flex: "none" }}>
          Continue
        </Button>
      </div>
    </Screen>
  );
}
