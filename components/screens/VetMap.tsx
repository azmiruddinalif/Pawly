import { ChevronLeft, Clock, LocateFixed, MapPin, Navigation, Search, SlidersHorizontal, Star } from "lucide-react";
import { Avatar, C, Card, Go, Pill, Screen } from "./kit";

const PINS = [
  { x: 92, y: 210, label: "৳500" },
  { x: 268, y: 168, label: "৳600" },
  { x: 300, y: 330, label: "৳450", on: true },
  { x: 140, y: 380, label: "৳700" },
  { x: 60, y: 300, label: "৳500" },
];

function MapArt() {
  return (
    <svg width="390" height="520" viewBox="0 0 390 520" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <rect width="390" height="520" fill="#E9EFEA" />
      <path d="M-10 420 C 80 380, 160 470, 260 430 S 400 400, 410 380 L410 520 L-10 520Z" fill="#CFE3EE" />
      <rect x="196" y="60" width="120" height="78" rx="14" fill="#D3E8D6" />
      <rect x="24" y="420" width="90" height="60" rx="12" fill="#D3E8D6" opacity=".7" />
      <g stroke="#FFFFFF" strokeLinecap="round">
        <path d="M-10 250 L 410 190" strokeWidth="14" />
        <path d="M180 -10 L 230 530" strokeWidth="12" />
        <path d="M-10 120 L 410 100" strokeWidth="7" />
        <path d="M60 -10 L 110 530" strokeWidth="7" />
        <path d="M330 -10 L 350 530" strokeWidth="7" />
        <path d="M-10 350 L 410 300" strokeWidth="7" />
      </g>
      <g stroke="#F6F8F6" strokeWidth="3">
        <path d="M-10 60 L 410 40" />
        <path d="M130 -10 L 160 530" />
        <path d="M270 -10 L 290 530" />
        <path d="M-10 300 L 410 250" />
      </g>
      <circle cx="210" cy="270" r="54" fill="#0F766E" opacity=".08" />
      <circle cx="210" cy="270" r="54" fill="none" stroke="#0F766E" strokeOpacity=".3" strokeDasharray="4 5" />
    </svg>
  );
}

export default function VetMapScreen() {
  return (
    <Screen>
      <div style={{ position: "relative", height: 520, flex: "none" }}>
        <MapArt />
        {/* you */}
        <span style={{ position: "absolute", left: 202, top: 262, width: 16, height: 16, borderRadius: 8, background: "#2563EB", border: "3px solid #fff", boxShadow: "0 0 0 6px rgba(37,99,235,.18)" }} />
        {PINS.map((p) => (
          <Go
            key={p.x}
            to="VetProfile"
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              transform: "translate(-50%,-100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                padding: "6px 10px",
                borderRadius: 14,
                background: p.on ? C.teal : "#fff",
                color: p.on ? "#fff" : C.text,
                fontSize: 12,
                fontWeight: 700,
                boxShadow: "0 4px 12px rgba(27,43,45,.16)",
              }}
            >
              <MapPin size={13} aria-hidden="true" />
              {p.label}
            </span>
            <span style={{ width: 2, height: 8, background: p.on ? C.teal : "#fff" }} />
          </Go>
        ))}

        <div style={{ position: "absolute", left: 16, right: 16, top: 12, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <Go
              to="FindVet"
              style={{ width: 48, height: 48, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(27,43,45,.1)" }}
            >
              <ChevronLeft size={22} aria-label="Back" />
            </Go>
            <div
              style={{ flex: 1, height: 48, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", fontSize: 14, color: C.muted, boxShadow: "0 2px 10px rgba(27,43,45,.1)" }}
            >
              <Search size={18} aria-hidden="true" />
              Dhanmondi, Dhaka
            </div>
            <span style={{ width: 48, height: 48, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(27,43,45,.1)" }}>
              <SlidersHorizontal size={18} aria-hidden="true" />
            </span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Pill active>
              <LocateFixed size={14} aria-hidden="true" /> Near me
            </Pill>
            <Pill>Preferred area</Pill>
            <Pill>Open now</Pill>
          </div>
        </div>
        <span style={{ position: "absolute", right: 16, bottom: 40, width: 44, height: 44, borderRadius: 22, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(27,43,45,.12)", color: C.teal }}>
          <Navigation size={18} aria-hidden="true" />
        </span>
      </div>

      <div style={{ flex: 1, marginTop: -24, background: C.bg, borderRadius: "24px 24px 0 0", position: "relative", padding: "10px 20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ alignSelf: "center", width: 40, height: 4, borderRadius: 2, background: "#D8D0C5" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 16 }}>8 vets within 3 km</b>
          <Go to="FindVet" style={{ fontSize: 13, color: C.teal, fontWeight: 600 }}>
            List view
          </Go>
        </div>
        <Go to="VetProfile">
          <Card pad={14}>
            <div style={{ display: "flex", gap: 12 }}>
              <Avatar text="NR" size={52} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 700 }}>Dr. Nabila Rahman</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>Feline and small animal medicine</div>
                <div style={{ display: "flex", gap: 12, fontSize: 12, color: C.muted, marginTop: 6 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <MapPin size={13} aria-hidden="true" /> 1.2 km
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <Clock size={13} aria-hidden="true" /> Chamber 4 to 9 PM
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <Star size={13} aria-hidden="true" /> 4.9
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <span style={{ flex: 1, height: 40, borderRadius: 12, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>
                Directions
              </span>
              <span style={{ flex: 1, height: 40, borderRadius: 12, background: C.teal, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>
                View profile
              </span>
            </div>
          </Card>
        </Go>
      </div>
    </Screen>
  );
}
