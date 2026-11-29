import { CalendarPlus, Clock, Paperclip, Send } from "lucide-react";
import { Avatar, Body, C, Card, Go, Pill, Screen, Top, VetTabs } from "./kit";

const THREADS = [
  { i: "M", pet: "Mimi · Sadia", msg: "She is eating less since yesterday.", at: "Starts 8:20 PM", live: false, unread: 2, bg: C.tealSoft, fg: C.teal },
  { i: "C", pet: "Coco · Anika", msg: "Sent a photo of the hay he left.", at: "Live now", live: true, unread: 1, bg: C.coralSoft, fg: C.coral },
  { i: "K", pet: "Kiwi · Tanvir", msg: "Thanks, doctor. Feathers look better.", at: "Ended", live: false, unread: 0, bg: C.sky, fg: "#1D5E86" },
];

export default function VetInboxScreen() {
  return (
    <Screen>
      <Top title="Consults" sub="Chats open only in your scheduled hours" />
      <Body gap={10}>
        <div style={{ display: "flex", gap: 8 }}>
          <Pill active>Today · 3</Pill>
          <Pill>Upcoming</Pill>
          <Pill>Past</Pill>
        </div>
        {THREADS.map((t) => (
          <Go key={t.pet} to="VetPatient">
            <Card pad={12} style={{ display: "flex", gap: 12, alignItems: "center", borderColor: t.live ? C.teal : C.line }}>
              <Avatar text={t.i} size={46} bg={t.bg} fg={t.fg} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b style={{ fontSize: 14 }}>{t.pet}</b>
                  <span style={{ fontSize: 11, fontWeight: 600, color: t.live ? C.teal : C.muted, display: "inline-flex", gap: 4, alignItems: "center" }}>
                    {t.live ? <span style={{ width: 6, height: 6, borderRadius: 3, background: C.teal }} /> : <Clock size={11} aria-hidden="true" />}
                    {t.at}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: C.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2 }}>{t.msg}</div>
              </div>
              {t.unread ? (
                <span style={{ minWidth: 20, height: 20, borderRadius: 10, background: C.teal, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {t.unread}
                </span>
              ) : null}
            </Card>
          </Go>
        ))}

        <Card pad={12} style={{ display: "grid", gap: 10, background: "#F6F2EC" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: 14 }}>Coco · live chat</b>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center", fontSize: 12, color: C.teal, fontWeight: 600 }}>
              <CalendarPlus size={14} aria-hidden="true" /> Send Cal.com link
            </span>
          </div>
          <div style={{ alignSelf: "start", maxWidth: "80%", padding: "8px 12px", borderRadius: "14px 14px 14px 4px", background: C.card, fontSize: 13 }}>
            He only ate a little hay this morning.
          </div>
          <div style={{ justifySelf: "end", maxWidth: "80%", padding: "8px 12px", borderRadius: "14px 14px 4px 14px", background: C.teal, color: "#fff", fontSize: 13 }}>
            Thanks. I can see his weight log. Is he drinking water?
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", height: 44, borderRadius: 14, background: C.card, border: `1px solid ${C.line}`, padding: "0 6px 0 12px", fontSize: 13, color: C.muted }}>
            <Paperclip size={16} aria-hidden="true" />
            <span style={{ flex: 1 }}>Reply to Anika</span>
            <span style={{ width: 34, height: 34, borderRadius: 11, background: C.teal, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Send size={16} aria-label="Send" />
            </span>
          </div>
        </Card>
      </Body>
      <VetTabs active="VetInbox" />
    </Screen>
  );
}
