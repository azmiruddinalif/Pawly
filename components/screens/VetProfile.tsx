import { BadgeCheck, Building2, CalendarDays, Clock, MapPin, MessageCircle, Star } from "lucide-react";
import { Avatar, Body, Button, C, Card, IconBox, Label, Pill, Screen, Top } from "./kit";

const CHAMBERS = [
  { name: "Paws and Whiskers Clinic", area: "Road 27, Dhanmondi", days: "Sat to Thu", time: "4:00 to 9:00 PM", km: "1.2 km" },
  { name: "Gulshan Animal Care", area: "Gulshan 2, Dhaka", days: "Friday", time: "10:00 AM to 1:00 PM", km: "7.8 km" },
];

export default function VetProfileScreen() {
  return (
    <Screen>
      <Top title="Vet profile" back="VetMap" />
      <Body gap={12}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <Avatar text="NR" size={64} />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <b style={{ fontSize: 19 }}>Dr. Nabila Rahman</b>
              <BadgeCheck size={18} color={C.teal} aria-label="Verified" />
            </div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>DVM, MS (Medicine) · 9 years</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, marginTop: 4 }}>
              <Star size={14} color={C.amber} fill={C.amber} aria-hidden="true" />
              <b>4.9</b>
              <span style={{ color: C.muted }}>· 312 reviews</span>
            </div>
          </div>
        </div>

        <div>
          <Label style={{ marginBottom: 8 }}>Specialist in</Label>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Feline medicine</Pill>
            <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Dermatology</Pill>
            <Pill tone={{ bg: C.tealSoft, fg: C.teal }}>Rabbits</Pill>
          </div>
        </div>

        <Label>Chambers</Label>
        {CHAMBERS.map((c) => (
          <Card key={c.name} pad={12} style={{ display: "flex", gap: 12 }}>
            <IconBox icon={Building2} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <b style={{ fontSize: 14 }}>{c.name}</b>
                <span style={{ fontSize: 12, color: C.teal, fontWeight: 600 }}>{c.km}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.muted, marginTop: 3 }}>
                <MapPin size={12} aria-hidden="true" /> {c.area}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.muted, marginTop: 2 }}>
                <Clock size={12} aria-hidden="true" /> {c.days}, {c.time}
              </div>
            </div>
          </Card>
        ))}

        <Label>Chat and meetings</Label>
        <Card pad={12} style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <MessageCircle size={18} color={C.teal} aria-hidden="true" />
            <span style={{ flex: 1 }}>Chat consult</span>
            <b>৳400</b>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <CalendarDays size={18} color={C.teal} aria-hidden="true" />
            <span style={{ flex: 1 }}>Meetings</span>
            <b>cal.com/dr-nabila</b>
          </div>
          <div style={{ fontSize: 12, color: C.muted, borderTop: `1px solid ${C.line}`, paddingTop: 8 }}>
            Dr. Nabila opens chat hours every week. Next: today 8:00 PM.
          </div>
        </Card>
      </Body>
      <div style={{ display: "flex", gap: 10, padding: "8px 20px 28px", borderTop: `1px solid ${C.line}`, background: C.card }}>
        <Button to="ChatSlots" ghost>
          <MessageCircle size={18} aria-hidden="true" /> Chat
        </Button>
        <Button to="BookSlot">Book a visit</Button>
      </div>
    </Screen>
  );
}
