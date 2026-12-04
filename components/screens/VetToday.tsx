import { ArrowLeftRight, CalendarDays, MessageCircle, Stethoscope } from "lucide-react";
import { Avatar, Body, C, Card, Go, IconBox, Label, Screen, VetTabs } from "./kit";

const QUEUE = [
  { t: "4:00 PM", pet: "Bruno", who: "Golden Retriever · Rafi", kind: "Chamber visit", icon: Stethoscope, now: true },
  { t: "5:00 PM", pet: "Coco", who: "Rabbit · Anika", kind: "Meeting · Cal.com", icon: CalendarDays },
  { t: "8:20 PM", pet: "Mimi", who: "Persian cat · Sadia", kind: "Chat consult", icon: MessageCircle },
];

export default function VetTodayScreen() {
  return (
    <Screen>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px 8px" }}>
        <Avatar text="NR" size={44} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: C.muted }}>Good afternoon</div>
          <b style={{ fontSize: 17 }}>Dr. Nabila</b>
        </div>
        <Go
          to="Today"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 34, padding: "0 12px", borderRadius: 17, background: C.tealSoft, color: C.teal, fontSize: 12, fontWeight: 700 }}
        >
          <Stethoscope size={14} aria-hidden="true" /> Vet mode
          <ArrowLeftRight size={13} aria-label="Switch to pet parent mode" />
        </Go>
      </div>
      <Body gap={10}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {[
            { n: "9", l: "Today" },
            { n: "3", l: "Chats waiting" },
            { n: "৳6.2k", l: "Earned" },
          ].map((s) => (
            <Card key={s.l} pad={12}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{s.n}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{s.l}</div>
            </Card>
          ))}
        </div>

        <Go to="VetPatient">
          <Card style={{ background: C.teal, border: "none", color: "#fff" }} pad={16}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>Next patient · in 10 min</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>Bruno, Golden Retriever</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>Low appetite for 2 days · weight up 0.6 kg</div>
            <div style={{ display: "inline-flex", marginTop: 12, padding: "8px 14px", borderRadius: 12, background: "rgba(255,255,255,.16)", fontSize: 13, fontWeight: 600 }}>
              Open record
            </div>
          </Card>
        </Go>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Label>Today&apos;s schedule</Label>
          <Go to="VetSchedule" style={{ fontSize: 12, color: C.teal, fontWeight: 600 }}>
            Edit hours
          </Go>
        </div>
        {QUEUE.map((q) => (
          <Go key={q.t} to={q.kind === "Chat consult" ? "VetInbox" : "VetPatient"}>
            <Card pad={12} style={{ display: "flex", gap: 12, alignItems: "center", borderColor: q.now ? C.teal : C.line }}>
              <IconBox icon={q.icon} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <b style={{ fontSize: 14 }}>{q.pet}</b>
                <div style={{ fontSize: 12, color: C.muted }}>{q.who}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <b style={{ fontSize: 13 }}>{q.t}</b>
                <div style={{ fontSize: 11, color: C.muted }}>{q.kind}</div>
              </div>
            </Card>
          </Go>
        ))}

        <Card pad={12}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <Label>This week</Label>
            <span style={{ fontSize: 12, color: C.muted }}>
              <b style={{ color: C.text }}>41</b> consults · <b style={{ color: C.text }}>4.9</b> rating
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 30, marginTop: 10 }}>
            {[5, 7, 6, 8, 4, 2, 9].map((n, i) => (
              <span key={i} style={{ flex: 1, height: n * 3.3, borderRadius: 5, background: i === 6 ? C.teal : C.tealSoft }} />
            ))}
          </div>
        </Card>
      </Body>
      <VetTabs active="VetToday" />
    </Screen>
  );
}
