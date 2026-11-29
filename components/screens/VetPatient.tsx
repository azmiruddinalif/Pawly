import { FileSignature, MessageCircle, TrendingUp, TriangleAlert } from "lucide-react";
import { Avatar, Body, Button, C, Card, Label, Pill, Screen, Top } from "./kit";

const ROWS = [
  { k: "Allergies", v: "Chicken" },
  { k: "Vaccines", v: "Rabies, DHPP up to date" },
  { k: "Last visit", v: "12 Oct · skin rash, resolved" },
];
const LOGS = [
  { t: "Today 8:00 AM", v: "Breakfast, ate half" },
  { t: "Yesterday", v: "Dinner skipped · walk normal" },
  { t: "2 days ago", v: "Potty normal · sleep longer" },
];
const W = [31.2, 31.3, 31.3, 31.5, 31.6, 31.8];

export default function VetPatientScreen() {
  return (
    <Screen>
      <Top title="Patient record" back="VetPatients" />
      <Body gap={10}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar text="B" size={56} bg={C.amberSoft} fg={C.amber} />
          <div style={{ flex: 1 }}>
            <b style={{ fontSize: 18 }}>Bruno</b>
            <div style={{ fontSize: 13, color: C.muted }}>Golden Retriever · Male · 4 yr</div>
            <div style={{ fontSize: 12, color: C.muted }}>Owner: Rafi Ahmed</div>
          </div>
          <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>4:00 PM</Pill>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "10px 12px", borderRadius: 14, background: C.coralSoft, color: C.coral, fontSize: 13 }}>
          <TriangleAlert size={16} aria-hidden="true" /> Appetite below usual for 2 days
        </div>

        <Card pad={12}>
          {ROWS.map((r, i) => (
            <div key={r.k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
              <span style={{ color: C.muted }}>{r.k}</span>
              <b style={{ fontWeight: 600 }}>{r.v}</b>
            </div>
          ))}
        </Card>

        <Card pad={12}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Label>Weight, 6 weeks</Label>
            <span style={{ display: "inline-flex", gap: 4, alignItems: "center", fontSize: 12, color: C.amber, fontWeight: 600 }}>
              <TrendingUp size={14} aria-hidden="true" /> +0.6 kg
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 56, marginTop: 10 }}>
            {W.map((w, i) => (
              <span key={i} style={{ flex: 1, borderRadius: 6, background: i === W.length - 1 ? C.teal : C.tealSoft, height: `${(w - 30.5) * 40}px` }} />
            ))}
          </div>
        </Card>

        <Label>Owner&apos;s recent logs</Label>
        <Card pad={12}>
          {LOGS.map((l, i) => (
            <div key={l.t} style={{ display: "flex", gap: 10, fontSize: 13, padding: "6px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
              <span style={{ width: 96, color: C.muted, flex: "none" }}>{l.t}</span>
              <span>{l.v}</span>
            </div>
          ))}
        </Card>
      </Body>
      <div style={{ display: "flex", gap: 10, padding: "8px 20px 28px", borderTop: `1px solid ${C.line}`, background: C.card }}>
        <Button to="VetInbox" ghost>
          <MessageCircle size={18} aria-hidden="true" /> Message
        </Button>
        <Button to="VetToday">
          <FileSignature size={18} aria-hidden="true" /> Prescribe
        </Button>
      </div>
    </Screen>
  );
}
