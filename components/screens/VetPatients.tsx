import { Search } from "lucide-react";
import { Avatar, Body, C, Card, Go, Pill, Screen, Top, VetTabs } from "./kit";

const PATIENTS = [
  { i: "B", name: "Bruno", meta: "Golden Retriever · 4 yr", owner: "Rafi Ahmed", last: "Today", flag: "Low appetite", bg: C.amberSoft, fg: C.amber },
  { i: "M", name: "Mimi", meta: "Persian cat · 2 yr", owner: "Sadia Islam", last: "Chat tonight", flag: "Follow-up", bg: C.tealSoft, fg: C.teal },
  { i: "C", name: "Coco", meta: "Rabbit · 1 yr", owner: "Anika Roy", last: "Yesterday", flag: "Weight drop", bg: C.coralSoft, fg: C.coral },
  { i: "K", name: "Kiwi", meta: "Budgie · 3 yr", owner: "Tanvir Hasan", last: "12 Nov", flag: "", bg: C.sky, fg: "#1D5E86" },
  { i: "L", name: "Leo", meta: "Tabby cat · 6 yr", owner: "Mitu Das", last: "5 Nov", flag: "Vaccine due", bg: C.lilac, fg: "#5B3B8C" },
];

export default function VetPatientsScreen() {
  return (
    <Screen>
      <Top title="Patients" sub="148 pets under your care" />
      <Body gap={10}>
        <div style={{ height: 48, borderRadius: 14, background: C.card, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", fontSize: 14, color: C.muted }}>
          <Search size={18} aria-hidden="true" /> Search pet, owner or phone
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Pill active>All</Pill>
          <Pill>Needs attention</Pill>
          <Pill>Dogs</Pill>
          <Pill>Cats</Pill>
        </div>
        {PATIENTS.map((p) => (
          <Go key={p.name} to="VetPatient">
            <Card pad={12} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar text={p.i} size={46} bg={p.bg} fg={p.fg} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b style={{ fontSize: 15 }}>{p.name}</b>
                  <span style={{ fontSize: 11, color: C.muted }}>{p.last}</span>
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>{p.meta}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: C.muted }}>{p.owner}</span>
                  {p.flag ? (
                    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 8, background: p.bg, color: p.fg }}>{p.flag}</span>
                  ) : null}
                </div>
              </div>
            </Card>
          </Go>
        ))}
      </Body>
      <VetTabs active="VetPatients" />
    </Screen>
  );
}
