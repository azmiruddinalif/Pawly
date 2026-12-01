import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { C, Go, Screen } from "./kit";

/** One onboarding slide: art on a soft disc, title, text, dots and a round next button. */
export function Slide({
  index,
  total,
  next,
  art,
  title,
  body,
}: {
  index: number;
  total: number;
  next: string;
  art: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <Screen>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "14px 20px 0" }}>
        <Go to="Main" style={{ height: 36, padding: "0 14px", borderRadius: 18, display: "flex", alignItems: "center", fontSize: 14, fontWeight: 600, color: C.teal }}>
          Skip
        </Go>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <div style={{ position: "absolute", width: 330, height: 330, borderRadius: "50%", border: `1px solid ${C.line}` }} />
        <div style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", background: C.tealSoft }} />
        <div style={{ position: "relative", width: 330, height: 330 }}>{art}</div>
      </div>

      <div style={{ padding: "0 28px", textAlign: "center", display: "grid", gap: 12 }}>
        <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.2, letterSpacing: -0.3 }}>{title}</div>
        <div style={{ fontSize: 15, lineHeight: 1.55, color: C.muted }}>{body}</div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "34px 28px 44px" }}>
        <div style={{ display: "flex", gap: 6 }} aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} style={{ width: i === index ? 24 : 8, height: 8, borderRadius: 4, background: i === index ? C.teal : C.line }} />
          ))}
        </div>
        <Go
          to={next}
          style={{ width: 60, height: 60, borderRadius: 30, background: C.teal, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px -10px rgba(15,118,110,.7)" }}
        >
          <ArrowRight size={24} aria-label="Next" />
        </Go>
      </div>
    </Screen>
  );
}

/** A small floating card used in the slide art. */
export function Float({ x, y, children, w }: { x: number; y: number; w?: number; children: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        padding: "10px 12px",
        borderRadius: 16,
        background: C.card,
        border: `1px solid ${C.line}`,
        boxShadow: "0 14px 30px -18px rgba(27,43,45,.45)",
        fontSize: 12,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {children}
    </div>
  );
}
