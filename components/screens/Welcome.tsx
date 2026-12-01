import { Moon } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { C } from "./kit";
import { Float, Slide } from "./Slide";

export default function WelcomeScreen() {
  return (
    <Slide
      index={0}
      total={3}
      next="Welcome2"
      title="Know their day before it happens"
      body="Pawly learns when your pet usually naps, eats and needs the litter box, and reminds you just in time."
      art={
        <>
          <div style={{ position: "absolute", left: 105, top: 105, width: 120, height: 120, borderRadius: 60, background: C.card, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 40px -20px rgba(15,118,110,.6)" }}>
            <PetIcon kind="cat" size={60} color={C.teal} />
          </div>
          <Float x={8} y={44} w={170}>
            <span style={{ width: 32, height: 32, borderRadius: 10, background: C.lilac, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Moon size={16} color="#5B3B8C" aria-hidden="true" />
            </span>
            <span>
              <b style={{ display: "block", fontSize: 13 }}>Nap in ~40 min</b>
              <span style={{ color: C.muted }}>86% sure</span>
            </span>
          </Float>
          <Float x={176} y={236} w={150}>
            <span style={{ width: 10, height: 10, borderRadius: 5, background: C.amber }} />
            <span>
              <b style={{ display: "block", fontSize: 13 }}>Litter box</b>
              <span style={{ color: C.muted }}>around 2:15 PM</span>
            </span>
          </Float>
        </>
      }
    />
  );
}
