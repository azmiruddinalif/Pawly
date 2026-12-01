import { Eye, Info, Sparkles, Waves } from "lucide-react";
import PetIcon from "@/components/ui/PetIcon";
import { Body, Button, C, Card, Screen, Top } from "./kit";

const TABS = [
  { k: "fish", label: "Fish", on: true },
  { k: "bird", label: "Bird" },
  { k: "rabbit", label: "Rabbit" },
  { k: "turtle", label: "Turtle" },
];

const SIGNS = [
  {
    icon: Sparkles,
    title: "Breeding stars",
    body: "In spring, males grow tiny white bumps on the gill covers and the front fins.",
    m: "White dots",
    f: "None",
  },
  {
    icon: Eye,
    title: "The vent, underneath",
    body: "Between the belly fins and the tail. Look from below in a clear cup.",
    m: "Thin, oval",
    f: "Round, raised",
  },
  {
    icon: Waves,
    title: "Body from above",
    body: "Females look rounder and fuller, most of all before laying eggs.",
    m: "Slim",
    f: "Round",
  },
];

export default function SexGuideScreen() {
  return (
    <Screen>
      <Top title="Male or female?" back="AddFish" />
      <Body gap={12}>
        <div style={{ display: "flex", gap: 6 }}>
          {TABS.map((t) => (
            <span
              key={t.k}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 34,
                padding: "0 12px",
                borderRadius: 17,
                fontSize: 13,
                fontWeight: 600,
                background: t.on ? C.teal : C.card,
                color: t.on ? "#fff" : C.muted,
                border: t.on ? "none" : `1px solid ${C.line}`,
              }}
            >
              <PetIcon kind={t.k} size={15} color={t.on ? "#fff" : C.muted} />
              {t.label}
            </span>
          ))}
        </div>

        <div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.25 }}>How to tell with goldfish</div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Easiest from 1 year old and in spring. Check 2 or 3 signs.</div>
        </div>

        {SIGNS.map(({ icon: Icon, title, body, m, f }) => (
          <Card key={title} pad={12} style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ width: 34, height: 34, borderRadius: 11, background: C.sky, color: "#1D5E86", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <Icon size={17} aria-hidden="true" />
              </span>
              <div>
                <b style={{ fontSize: 14 }}>{title}</b>
                <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginTop: 2 }}>{body}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontSize: 12 }}>
              <span style={{ padding: "6px 10px", borderRadius: 10, background: "#E3F0FB", color: "#1D5E86" }}>
                <b>Male</b> · {m}
              </span>
              <span style={{ padding: "6px 10px", borderRadius: 10, background: "#FBE6EE", color: "#9C2F5A" }}>
                <b>Female</b> · {f}
              </span>
            </div>
          </Card>
        ))}

        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 14, background: C.amberSoft, color: "#7A3E06", fontSize: 12, lineHeight: 1.45 }}>
          <Info size={15} style={{ flex: "none", marginTop: 1 }} aria-hidden="true" />
          Still not sure? Keep &quot;Not sure yet&quot;. Change it any time, or ask a vet to check in chat.
        </div>
      </Body>
      <div style={{ padding: "8px 20px 34px" }}>
        <Button to="AddFish" style={{ flex: "none" }}>
          Got it
        </Button>
      </div>
    </Screen>
  );
}
