import { CalendarDays, Clock, ExternalLink, Info, MapPin } from "lucide-react";
import { Avatar, Body, Button, C, Card, Label, Pill, Screen, Top } from "./kit";

const DAYS = [
  { d: "Sun", n: 29, on: true },
  { d: "Mon", n: 30 },
  { d: "Tue", n: 1 },
  { d: "Wed", n: 2 },
  { d: "Thu", n: 3 },
];
const TIMES = ["10:00 AM", "10:30 AM", "11:30 AM", "5:00 PM", "5:30 PM", "6:00 PM"];
const PICKED = "5:30 PM";

/** Meetings are booked on the vet's own Cal.com or Calendly page. Pawly has no calls. */
export default function MeetingScreen() {
  return (
    <Screen>
      <Top title="Schedule a meeting" back="Chat" />
      <Body gap={10}>
        <Card pad={12} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar text="NR" size={44} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <b style={{ fontSize: 15 }}>Dr. Nabila Rahman</b>
            <div style={{ fontSize: 12, color: C.muted }}>cal.com/dr-nabila</div>
          </div>
          <Pill tone={{ bg: "#111111", fg: "#ffffff" }} style={{ height: 28, fontSize: 11, padding: "0 10px" }}>
            Cal.com
          </Pill>
        </Card>

        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 14, background: C.tealSoft, color: C.teal, fontSize: 12, lineHeight: 1.45 }}>
          <Info size={15} style={{ flex: "none", marginTop: 1 }} aria-hidden="true" />
          Meetings are booked on the vet&apos;s own Cal.com or Calendly page. Your invite and reminders arrive by email.
        </div>

        <Label>Meeting type</Label>
        <Card pad={0} style={{ overflow: "hidden" }}>
          {[
            { t: "Follow-up meeting", m: "15 min", where: "At the chamber, Dhanmondi", on: true },
            { t: "New patient consultation", m: "30 min", where: "At the chamber, Dhanmondi" },
          ].map((e, i) => (
            <div
              key={e.t}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "center",
                padding: 12,
                borderTop: i ? `1px solid ${C.line}` : "none",
                background: e.on ? "#F2FAF7" : C.card,
              }}
            >
              <span style={{ width: 4, alignSelf: "stretch", borderRadius: 2, background: e.on ? C.teal : C.line }} />
              <div style={{ flex: 1 }}>
                <b style={{ fontSize: 14 }}>{e.t}</b>
                <div style={{ display: "flex", gap: 10, fontSize: 12, color: C.muted, marginTop: 3 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <Clock size={12} aria-hidden="true" /> {e.m}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <MapPin size={12} aria-hidden="true" /> {e.where}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Card>

        <div style={{ display: "flex", gap: 6 }}>
          {DAYS.map((d) => (
            <span
              key={d.n}
              style={{
                flex: 1,
                height: 56,
                borderRadius: 14,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: d.on ? C.teal : C.card,
                color: d.on ? "#fff" : C.text,
                border: d.on ? "none" : `1px solid ${C.line}`,
              }}
            >
              <span style={{ fontSize: 11, opacity: 0.8 }}>{d.d}</span>
              <b style={{ fontSize: 16 }}>{d.n}</b>
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {TIMES.map((t) => {
            const on = t === PICKED;
            return (
              <span
                key={t}
                style={{
                  height: 40,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 600,
                  background: on ? C.teal : C.card,
                  color: on ? "#fff" : C.text,
                  border: on ? "none" : `1px solid ${C.line}`,
                }}
              >
                {t}
              </span>
            );
          })}
        </div>
      </Body>
      <div style={{ padding: "8px 20px 28px", borderTop: `1px solid ${C.line}`, background: C.card, display: "grid", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 12, color: C.muted }}>
          <CalendarDays size={13} aria-hidden="true" /> Sun 29 Nov, 5:30 PM · Follow-up meeting
        </div>
        <Button to="Appointments" style={{ flex: "none" }}>
          Continue on Cal.com <ExternalLink size={16} aria-hidden="true" />
        </Button>
      </div>
    </Screen>
  );
}
