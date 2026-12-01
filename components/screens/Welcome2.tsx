import { BadgeCheck, MapPin, Star } from "lucide-react";
import { Avatar, C } from "./kit";
import { Float, Slide } from "./Slide";

const PINS = [
  { x: 70, y: 92 },
  { x: 236, y: 120 },
  { x: 120, y: 236 },
];

export default function Welcome2Screen() {
  return (
    <Slide
      index={1}
      total={3}
      next="Main"
      title="A trusted vet, close by"
      body="Find vets and clinics on the map, chat during their hours or book a visit. Your pet's records go with you."
      art={
        <>
          {PINS.map((p, i) => (
            <span
              key={i}
              style={{ position: "absolute", left: p.x, top: p.y, width: 40, height: 40, borderRadius: "50% 50% 50% 4px", rotate: "-45deg", background: i === 1 ? C.teal : C.card, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <MapPin size={18} color={i === 1 ? "#fff" : C.teal} style={{ rotate: "45deg" }} aria-hidden="true" />
            </span>
          ))}
          <Float x={60} y={150} w={212}>
            <Avatar text="NR" size={38} />
            <span style={{ flex: 1 }}>
              <b style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
                Dr. Nabila Rahman <BadgeCheck size={13} color={C.teal} aria-hidden="true" />
              </b>
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: C.muted }}>
                <Star size={11} color={C.amber} fill={C.amber} aria-hidden="true" /> 4.9 · 1.2 km away
              </span>
            </span>
          </Float>
        </>
      }
    />
  );
}
