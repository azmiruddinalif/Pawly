import { Droplets, Info, Moon, Sparkles, Toilet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Body, C, Card, Go, IconBox, Label, Pill, Screen, Top } from "./kit";

const NEXT: { icon: LucideIcon; name: string; at: string; window: string; conf: number; bg: string; fg: string }[] = [
  { icon: Moon, name: "Next nap", at: "2:40 PM", window: "Likely 2:20 to 3:00 PM, about 1 h 30 min", conf: 86, bg: C.lilac, fg: "#5B3B8C" },
  { icon: Droplets, name: "Next pee", at: "3:15 PM", window: "Likely within 30 min of waking", conf: 78, bg: C.sky, fg: "#1D5E86" },
  { icon: Toilet, name: "Next potty", at: "8:10 PM", window: "Usually 1 hour after dinner", conf: 72, bg: C.amberSoft, fg: C.amber },
];

/** 24 h ribbon: [start hour, end hour, kind] */
const DAY: [number, number, "sleep" | "pee" | "potty" | "meal"][] = [
  [0, 6.5, "sleep"],
  [7, 7.4, "meal"],
  [8.2, 8.5, "pee"],
  [9, 9.4, "potty"],
  [11.5, 13, "sleep"],
  [13.2, 13.6, "meal"],
  [14.6, 16, "sleep"],
  [16.2, 16.5, "pee"],
  [20, 20.4, "meal"],
  [21.1, 21.4, "potty"],
  [22.5, 24, "sleep"],
];
const TONE = { sleep: "#B9A4DC", pee: "#7FB9DE", potty: "#E3A64A", meal: "#6DB7A3" };

export default function PredictionsScreen() {
  return (
    <Screen>
      <Top title="Today's forecast" sub="Mimi · Persian cat" back="Home" />
      <Body gap={10}>
        <div style={{ display: "flex", gap: 8 }}>
          <Pill active>Mimi</Pill>
          <Pill>Bruno</Pill>
          <Pill>Coco</Pill>
        </div>

        <Card style={{ background: C.teal, border: "none", color: "#fff" }} pad={16}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, opacity: 0.85 }}>
            <Sparkles size={16} aria-hidden="true" /> Learned from 21 days of logs
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 8, lineHeight: 1.25 }}>Mimi will probably nap in about 40 minutes.</div>
        </Card>

        {NEXT.map((n) => (
          <Card key={n.name} pad={12} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <IconBox icon={n.icon} bg={n.bg} fg={n.fg} size={44} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 14, color: C.muted }}>{n.name}</span>
                <b style={{ fontSize: 17 }}>{n.at}</b>
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{n.window}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <span style={{ flex: 1, height: 4, borderRadius: 2, background: "#EFE9E1", overflow: "hidden" }}>
                  <span style={{ display: "block", width: `${n.conf}%`, height: "100%", background: C.teal }} />
                </span>
                <span style={{ fontSize: 11, color: C.muted }}>{n.conf}% sure</span>
              </div>
            </div>
          </Card>
        ))}

        <Card pad={14}>
          <Label>Usual day</Label>
          <div style={{ position: "relative", height: 22, borderRadius: 6, background: "#F3EEE7", marginTop: 10, overflow: "hidden" }}>
            {DAY.map(([a, b, k], i) => (
              <span
                key={i}
                style={{ position: "absolute", top: 0, bottom: 0, left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%`, background: TONE[k] }}
              />
            ))}
            <span style={{ position: "absolute", top: -2, bottom: -2, left: `${(14 / 24) * 100}%`, width: 2, background: C.text }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.muted, marginTop: 6 }}>
            <span>12 AM</span>
            <span>6 AM</span>
            <span>12 PM</span>
            <span>6 PM</span>
            <span>12 AM</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 10, fontSize: 12, color: C.muted }}>
            {(Object.keys(TONE) as (keyof typeof TONE)[]).map((k) => (
              <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5, textTransform: "capitalize" }}>
                <span style={{ width: 8, height: 8, borderRadius: 4, background: TONE[k] }} />
                {k}
              </span>
            ))}
          </div>
        </Card>

        <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, color: C.muted, lineHeight: 1.45 }}>
          <Info size={14} style={{ flex: "none", marginTop: 2 }} aria-hidden="true" />
          <span>
            Forecasts come from your own logs and are not a diagnosis.{" "}
            <Go to="FindVet" style={{ color: C.teal, fontWeight: 600 }}>
              Ask a vet
            </Go>{" "}
            if a pattern changes suddenly.
          </span>
        </div>
      </Body>
    </Screen>
  );
}
