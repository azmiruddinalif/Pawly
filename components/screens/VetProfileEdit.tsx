import { Building2, Eye, MapPin, Pencil, Plus } from "lucide-react";
import { Avatar, Body, C, Card, Go, IconBox, Label, Pill, Screen, Top, VetTabs } from "./kit";

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, padding: "8px 0" }}>
      <span style={{ color: C.muted }}>{k}</span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
        {v} <Pencil size={12} color={C.muted} aria-hidden="true" />
      </span>
    </div>
  );
}

export default function VetProfileEditScreen() {
  return (
    <Screen>
      <Top
        title="My profile"
        right={
          <Go to="VetProfile" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: C.teal }}>
            <Eye size={14} aria-hidden="true" /> Preview
          </Go>
        }
      />
      <Body gap={10}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar text="NR" size={56} />
          <div>
            <b style={{ fontSize: 17 }}>Dr. Nabila Rahman</b>
            <div style={{ fontSize: 12, color: C.teal, fontWeight: 600 }}>Verified · BVC Reg. 4417</div>
          </div>
        </div>

        <Label>Specialities</Label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Feline medicine</Pill>
          <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Dermatology</Pill>
          <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Rabbits</Pill>
          <Pill>
            <Plus size={13} aria-hidden="true" /> Add
          </Pill>
        </div>

        <Label>Chambers and locations</Label>
        {[
          { n: "Paws and Whiskers Clinic", a: "Road 27, Dhanmondi", h: "Sat to Thu · 4 to 9 PM" },
          { n: "Gulshan Animal Care", a: "Gulshan 2", h: "Fri · 10 AM to 1 PM" },
        ].map((c) => (
          <Card key={c.n} pad={12} style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <IconBox icon={Building2} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontSize: 14 }}>{c.n}</b>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.muted }}>
                <MapPin size={12} aria-hidden="true" /> {c.a}
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>{c.h}</div>
            </div>
            <Pencil size={14} color={C.muted} aria-hidden="true" />
          </Card>
        ))}
        <div style={{ height: 44, borderRadius: 14, border: `1px dashed ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 13, fontWeight: 600, color: C.teal }}>
          <Plus size={16} aria-hidden="true" /> Add a chamber on the map
        </div>

        <Label>Fees and consults</Label>
        <Card pad={12} style={{ paddingTop: 4, paddingBottom: 4 }}>
          <Field k="Chamber visit" v="৳700" />
          <div style={{ borderTop: `1px solid ${C.line}` }} />
          <Field k="Meeting link" v="cal.com/dr-nabila" />
          <div style={{ borderTop: `1px solid ${C.line}` }} />
          <Field k="Chat consult" v="৳400" />
        </Card>
      </Body>
      <VetTabs active="VetProfileEdit" />
    </Screen>
  );
}
