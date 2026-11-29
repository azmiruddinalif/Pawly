import { Building2, CalendarDays, MessageCircle, Plus } from "lucide-react";
import { Body, Button, C, Card, Label, Screen, Top, VetTabs } from "./kit";

const DAYS = [
  { d: "Sun", n: 29, on: true },
  { d: "Mon", n: 30 },
  { d: "Tue", n: 1 },
  { d: "Wed", n: 2 },
  { d: "Thu", n: 3 },
  { d: "Fri", n: 4, off: true },
  { d: "Sat", n: 5 },
];

const KIND = {
  chamber: { label: "Chamber", icon: Building2, bg: C.amberSoft, fg: C.amber },
  meeting: { label: "Meeting", icon: CalendarDays, bg: C.lilac, fg: "#5B3B8C" },
  chat: { label: "Chat", icon: MessageCircle, bg: C.tealSoft, fg: C.teal },
};

const BLOCKS: { from: string; to: string; kind: keyof typeof KIND; where: string; booked: string }[] = [
  { from: "10:00 AM", to: "1:00 PM", kind: "meeting", where: "Booked on Cal.com · 30 min", booked: "4 of 6 booked" },
  { from: "4:00 PM", to: "7:30 PM", kind: "chamber", where: "Paws and Whiskers, Dhanmondi", booked: "7 of 10 booked" },
  { from: "8:00 PM", to: "10:00 PM", kind: "chat", where: "Online · 20 min slots", booked: "2 of 6 booked" },
];

export default function VetScheduleScreen() {
  return (
    <Screen>
      <Top
        title="My schedule"
        sub="Only you can set these hours"
        right={
          <span style={{ width: 44, height: 44, borderRadius: 22, background: C.teal, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Plus size={20} aria-label="Add hours" />
          </span>
        }
      />
      <Body gap={12}>
        <div style={{ display: "flex", gap: 6 }}>
          {DAYS.map((d) => (
            <span
              key={d.d}
              style={{
                flex: 1,
                height: 60,
                borderRadius: 14,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                background: d.on ? C.teal : C.card,
                color: d.on ? "#fff" : d.off ? "#C9C2B8" : C.text,
                border: d.on ? "none" : `1px solid ${C.line}`,
              }}
            >
              <span style={{ fontSize: 11, opacity: 0.8 }}>{d.d}</span>
              <b style={{ fontSize: 16 }}>{d.n}</b>
              {d.off ? <span style={{ fontSize: 9 }}>Leave</span> : null}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {Object.values(KIND).map((k) => (
            <span key={k.label} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: C.muted }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: k.bg, border: `1px solid ${k.fg}` }} />
              {k.label}
            </span>
          ))}
        </div>

        <Label>Sunday 29 November</Label>
        {BLOCKS.map((b) => {
          const k = KIND[b.kind];
          const Icon = k.icon;
          return (
            <Card key={b.from} pad={0} style={{ display: "flex", overflow: "hidden" }}>
              <span style={{ width: 6, background: k.fg, flex: "none" }} />
              <div style={{ flex: 1, padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <b style={{ fontSize: 15 }}>
                    {b.from} to {b.to}
                  </b>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 8, background: k.bg, color: k.fg }}>
                    <Icon size={12} aria-hidden="true" /> {k.label}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{b.where}</div>
                <div style={{ fontSize: 12, marginTop: 6, fontWeight: 600 }}>{b.booked}</div>
              </div>
            </Card>
          );
        })}

        <Card pad={12} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
          <span>
            <b>Repeat every week</b>
            <div style={{ fontSize: 12, color: C.muted }}>Pet parents can only book inside these hours</div>
          </span>
          <span style={{ width: 44, height: 26, borderRadius: 13, background: C.teal, position: "relative", flex: "none" }}>
            <span style={{ position: "absolute", right: 3, top: 3, width: 20, height: 20, borderRadius: 10, background: "#fff" }} />
          </span>
        </Card>

        <Button to="VetToday" style={{ flex: "none" }}>
          Publish schedule
        </Button>
      </Body>
      <VetTabs active="VetSchedule" />
    </Screen>
  );
}
