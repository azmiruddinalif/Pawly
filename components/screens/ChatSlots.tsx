import { Lock, MessageCircle } from "lucide-react";
import { Avatar, Body, Button, C, Card, Label, Screen, Top } from "./kit";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];
// November 2026 starts on a Sunday. Days the vet opened chat hours:
const OPEN = new Set([2, 3, 5, 9, 10, 12, 16, 17, 19, 23, 24, 26, 29, 30]);
const TODAY = 29;
const SLOTS = [
  { t: "8:00 PM", s: "open" },
  { t: "8:20 PM", s: "picked" },
  { t: "8:40 PM", s: "booked" },
  { t: "9:00 PM", s: "open" },
  { t: "9:20 PM", s: "open" },
  { t: "9:40 PM", s: "booked" },
] as const;

export default function ChatSlotsScreen() {
  return (
    <Screen>
      <Top title="Chat schedule" back="VetProfile" />
      <Body gap={12}>
        <Card pad={12} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar text="NR" size={44} />
          <div style={{ flex: 1 }}>
            <b style={{ fontSize: 15 }}>Dr. Nabila Rahman</b>
            <div style={{ fontSize: 12, color: C.muted }}>Chat consult · 20 min · ৳400</div>
          </div>
        </Card>

        <div
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            padding: "10px 12px",
            borderRadius: 14,
            background: C.tealSoft,
            color: C.teal,
            fontSize: 12,
            lineHeight: 1.45,
          }}
        >
          <Lock size={15} style={{ flex: "none", marginTop: 1 }} aria-hidden="true" />
          The vet sets these hours. Pick any open time and the chat unlocks then.
        </div>

        <Card pad={14}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: 15 }}>November 2026</b>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, color: C.muted }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: C.teal }} /> Vet available
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginTop: 12, textAlign: "center" }}>
            {WEEK.map((d, i) => (
              <span key={i} style={{ fontSize: 11, color: C.muted, paddingBottom: 4 }}>
                {d}
              </span>
            ))}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
              const open = OPEN.has(d);
              const today = d === TODAY;
              return (
                <span
                  key={d}
                  style={{
                    height: 34,
                    borderRadius: 10,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: today ? 700 : 500,
                    background: today ? C.teal : "transparent",
                    color: today ? "#fff" : open ? C.text : "#C9C2B8",
                  }}
                >
                  {d}
                  {open && !today ? <span style={{ width: 4, height: 4, borderRadius: 2, background: C.teal, marginTop: 1 }} /> : null}
                </span>
              );
            })}
          </div>
        </Card>

        <Label>Sun 29 Nov · set by the vet</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {SLOTS.map((s) => (
            <span
              key={s.t}
              style={{
                height: 44,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 600,
                background: s.s === "picked" ? C.teal : C.card,
                color: s.s === "picked" ? "#fff" : s.s === "booked" ? "#C9C2B8" : C.text,
                border: s.s === "picked" ? "none" : `1px solid ${C.line}`,
                textDecoration: s.s === "booked" ? "line-through" : "none",
              }}
            >
              {s.t}
            </span>
          ))}
        </div>
      </Body>
      <div style={{ padding: "8px 20px 28px", borderTop: `1px solid ${C.line}`, background: C.card, display: "grid", gap: 8 }}>
        <div style={{ fontSize: 13, color: C.muted, textAlign: "center" }}>Chat with Dr. Nabila, today 8:20 PM</div>
        <Button to="Payment" style={{ flex: "none" }}>
          <MessageCircle size={18} aria-hidden="true" /> Reserve chat time
        </Button>
      </div>
    </Screen>
  );
}
