import { Check } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { Button, C, Go, Screen } from "./kit";

const KINDS = [
  { k: "dog", bg: C.amberSoft, x: 30, y: 40 },
  { k: "cat", bg: "#FBD3C0", x: 236, y: 26 },
  { k: "bird", bg: C.mint, x: 0, y: 176 },
  { k: "fish", bg: C.sky, x: 254, y: 176 },
  { k: "rabbit", bg: C.lilac, x: 128, y: 250 },
];

export default function AccountReadyScreen() {
  return (
    <Screen>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 30 }}>
        <div style={{ position: "relative", width: 316, height: 320 }}>
          {KINDS.map((p) => (
            <span key={p.k} style={{ position: "absolute", left: p.x, top: p.y, width: 62, height: 62, borderRadius: 20, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PetIcon kind={p.k} size={30} color={C.teal} />
            </span>
          ))}
          <span style={{ position: "absolute", left: 108, top: 100, width: 100, height: 100, borderRadius: 50, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 12px #DDF1EC, 0 20px 40px -16px rgba(15,118,110,.7)" }}>
            <Check size={46} color="#fff" strokeWidth={2.6} aria-hidden="true" />
          </span>
        </div>
      </div>
      <div style={{ padding: "0 28px", textAlign: "center", display: "grid", gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.teal, letterSpacing: 1, textTransform: "uppercase" }}>Account ready</div>
        <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.2 }}>Welcome to Pawly, Sadia</div>
        <div style={{ fontSize: 15, lineHeight: 1.55, color: C.muted }}>
          Now add your pets. One account holds them all: a dog, two budgies, a tank of fish, whatever your family looks like.
        </div>
      </div>
      <div style={{ padding: "30px 20px 40px", display: "grid", gap: 12 }}>
        <Button to="Species" style={{ flex: "none" }}>
          Add my pets
        </Button>
        <Go to="Home" style={{ textAlign: "center", fontSize: 14, fontWeight: 600, color: C.muted, padding: 6 }}>
          I will do this later
        </Go>
      </div>
    </Screen>
  );
}
