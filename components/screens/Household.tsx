import { ChevronRight, HelpCircle, Plus } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { Avatar, Body, Button, C, Card, Go, Label, Screen, Steps, Top } from "./kit";

const GROUPS = [
  {
    kind: "cat",
    label: "Cats",
    bg: "#FBD3C0",
    pets: [{ name: "Mimi", info: "Persian · Female · 2 yr" }],
  },
  {
    kind: "bird",
    label: "Birds",
    bg: C.mint,
    pets: [
      { name: "Kiwi", info: "Budgie · Male (blue cere) · 1 yr" },
      { name: "Sunny", info: "Budgie · Female (brown cere) · 1 yr" },
    ],
  },
  {
    kind: "fish",
    label: "Fish",
    bg: C.sky,
    pets: [{ name: "Bubbles", info: "Goldfish · Sex not sure yet", unsure: true }],
  },
];

export default function HouseholdScreen() {
  const count = GROUPS.reduce((n, g) => n + g.pets.length, 0);
  return (
    <Screen>
      <Top title="Your pets" back="AddFish" />
      <Steps total={4} done={4} />
      <Body gap={12}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
          <Avatar text="SK" size={46} />
          <div style={{ flex: 1 }}>
            <b style={{ fontSize: 16 }}>Sadia&apos;s pets</b>
            <div style={{ fontSize: 13, color: C.muted }}>
              {count} pets in 3 kinds, one account
            </div>
          </div>
        </div>

        {GROUPS.map((g) => (
          <div key={g.kind} style={{ display: "grid", gap: 8 }}>
            <Label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <PetIcon kind={g.kind} size={14} color={C.muted} /> {g.label} · {g.pets.length}
            </Label>
            <Card pad={0} style={{ overflow: "hidden" }}>
              {g.pets.map((p, i) => (
                <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderTop: i ? `1px solid ${C.line}` : "none" }}>
                  <span style={{ width: 42, height: 42, borderRadius: 14, background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                    <PetIcon kind={g.kind} size={22} color={C.teal} />
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 15 }}>{p.name}</b>
                    <div style={{ fontSize: 12, color: C.muted }}>{p.info}</div>
                  </div>
                  {"unsure" in p ? (
                    <Go to="SexGuide" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: C.teal }}>
                      <HelpCircle size={14} aria-hidden="true" /> How to tell
                    </Go>
                  ) : (
                    <ChevronRight size={18} color={C.muted} aria-hidden="true" />
                  )}
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Go to="Species">
          <div style={{ height: 50, borderRadius: 16, border: `1.5px dashed ${C.teal}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 14, fontWeight: 700, color: C.teal }}>
            <Plus size={18} aria-hidden="true" /> Add another pet
          </div>
        </Go>
      </Body>
      <div style={{ padding: "8px 20px 34px" }}>
        <Button to="HealthInfo" style={{ flex: "none" }}>
          Continue to health info
        </Button>
      </div>
    </Screen>
  );
}
