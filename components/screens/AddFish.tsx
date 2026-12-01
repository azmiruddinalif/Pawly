import { Camera, Check, ChevronRight, HelpCircle } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { Body, Button, C, Field, Go, Screen, Steps, Top } from "./kit";

const PETS = [
  { k: "cat", label: "Mimi", done: true },
  { k: "bird", label: "Kiwi", done: true },
  { k: "fish", label: "Fish", done: false },
];

const SEX = ["Male", "Female", "Not sure yet"];
const PICKED = "Not sure yet";

export default function AddFishScreen() {
  return (
    <Screen>
      <Top title="Add your pets" sub="Pet 3 of 3 · Fish" back="PetDetails" />
      <Steps total={4} done={3} />
      <Body gap={12}>
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          {PETS.map((p) => (
            <span
              key={p.k}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 34,
                padding: "0 12px",
                borderRadius: 17,
                fontSize: 13,
                fontWeight: 600,
                background: p.done ? C.tealSoft : C.teal,
                color: p.done ? C.teal : "#fff",
              }}
            >
              <PetIcon kind={p.k} size={16} color={p.done ? C.teal : "#fff"} />
              {p.label}
              {p.done ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : null}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ position: "relative", width: 74, height: 74, borderRadius: 24, background: C.sky, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <PetIcon kind="fish" size={36} color={C.teal} />
            <span style={{ position: "absolute", right: -4, bottom: -4, width: 28, height: 28, borderRadius: 14, background: C.teal, border: "3px solid #FBF7F2", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Camera size={13} color="#fff" aria-hidden="true" />
            </span>
          </span>
          <div>
            <b style={{ fontSize: 18 }}>Bubbles</b>
            <div style={{ fontSize: 13, color: C.muted }}>Add a photo so vets can see the colours.</div>
          </div>
        </div>

        <Field label="Name" value="Bubbles" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="Type" value="Goldfish" />
          <Field label="Tank" value="60 L, living room" />
        </div>

        <div style={{ display: "grid", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Male or female?</span>
          <div style={{ display: "flex", gap: 6, padding: 4, borderRadius: 14, background: "#F1EBE3" }}>
            {SEX.map((s) => (
              <span
                key={s}
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: 11,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 600,
                  background: s === PICKED ? C.card : "transparent",
                  color: s === PICKED ? C.text : C.muted,
                  boxShadow: s === PICKED ? "0 2px 6px rgba(27,43,45,.12)" : "none",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <Go to="SexGuide">
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 16, background: C.tealSoft, color: C.teal }}>
            <HelpCircle size={22} aria-hidden="true" style={{ flex: "none" }} />
            <span style={{ flex: 1, fontSize: 13, lineHeight: 1.4 }}>
              <b style={{ display: "block", fontSize: 14 }}>Hard to tell with fish</b>
              See how to tell a male from a female goldfish
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </div>
        </Go>
      </Body>
      <div style={{ padding: "8px 20px 34px" }}>
        <Button to="Household" style={{ flex: "none" }}>
          Save Bubbles
        </Button>
      </div>
    </Screen>
  );
}
