// Small building blocks for the hand-written app screens (390 × 844 canvas).
import {
  CalendarClock,
  CalendarDays,
  ChevronLeft,
  House,
  Inbox,
  LayoutDashboard,
  PawPrint,
  Stethoscope,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

export const C = {
  bg: "#FBF7F2",
  card: "#FFFFFF",
  line: "#E6DED3",
  text: "#1B2B2D",
  muted: "#5B6B6E",
  teal: "#0F766E",
  tealSoft: "#DDF1EC",
  amber: "#B45309",
  amberSoft: "#FCE3A6",
  coral: "#B93C0B",
  coralSoft: "#FCE6DA",
  sky: "#CBE6F7",
  lilac: "#E5D9F4",
  mint: "#CDEBD9",
};

export function Screen({ children, bg = C.bg }: { children: ReactNode; bg?: string }) {
  return (
    <div
      style={{
        width: 390,
        height: 844,
        background: bg,
        fontFamily: "var(--font-jakarta),system-ui,sans-serif",
        color: C.text,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {children}
    </div>
  );
}

export function Go({ to, children, style }: { to: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <a href={`#${to}`} data-to={to} style={{ textDecoration: "none", color: "inherit", ...style }}>
      {children}
    </a>
  );
}

export function Top({ title, back, right, sub }: { title: string; back?: string; right?: ReactNode; sub?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px 8px", minHeight: 60 }}>
      {back ? (
        <Go
          to={back}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            background: C.card,
            border: `1px solid ${C.line}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ChevronLeft size={22} color={C.text} strokeWidth={1.8} aria-label="Back" />
        </Go>
      ) : (
        <span style={{ width: 44, height: 44 }} />
      )}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontWeight: 700, fontSize: 17 }}>{title}</div>
        {sub ? <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{sub}</div> : null}
      </div>
      <div style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>{right}</div>
    </div>
  );
}

export function Body({ children, gap = 12, style }: { children: ReactNode; gap?: number; style?: CSSProperties }) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        padding: "8px 20px 16px",
        display: "flex",
        flexDirection: "column",
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Card({ children, style, pad = 14 }: { children: ReactNode; style?: CSSProperties; pad?: number }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: pad, ...style }}>{children}</div>
  );
}

export function Label({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: C.muted, textTransform: "uppercase", ...style }}>
      {children}
    </div>
  );
}

export function Pill({
  children,
  active,
  tone,
  style,
}: {
  children: ReactNode;
  active?: boolean;
  tone?: { bg: string; fg: string };
  style?: CSSProperties;
}) {
  const bg = tone?.bg ?? (active ? C.teal : C.card);
  const fg = tone?.fg ?? (active ? "#FFFFFF" : C.text);
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 34,
        padding: "0 14px",
        borderRadius: 17,
        background: bg,
        color: fg,
        border: active || tone ? "none" : `1px solid ${C.line}`,
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Avatar({ text, size = 48, bg = C.tealSoft, fg = C.teal }: { text: string; size?: number; bg?: string; fg?: string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: bg,
        color: fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: size * 0.34,
        flex: "none",
      }}
    >
      {text}
    </div>
  );
}

export function Button({
  to,
  children,
  ghost,
  style,
}: {
  to: string;
  children: ReactNode;
  ghost?: boolean;
  style?: CSSProperties;
}) {
  return (
    <Go
      to={to}
      style={{
        height: 52,
        borderRadius: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        fontWeight: 700,
        fontSize: 15,
        background: ghost ? C.card : C.teal,
        color: ghost ? C.text : "#FFFFFF",
        border: ghost ? `1px solid ${C.line}` : "none",
        flex: 1,
        ...style,
      }}
    >
      {children}
    </Go>
  );
}

export function IconBox({ icon: Icon, bg = C.tealSoft, fg = C.teal, size = 40 }: { icon: LucideIcon; bg?: string; fg?: string; size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        background: bg,
        color: fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      <Icon size={size * 0.5} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

function Tabs({ items, active }: { items: { to: string; label: string; icon: LucideIcon }[]; active: string }) {
  return (
    <nav aria-label="Main" style={{ display: "flex", borderTop: `1px solid ${C.line}`, background: C.card, paddingBottom: 18 }}>
      {items.map(({ to, label, icon: Icon }) => {
        const on = to === active;
        return (
          <Go
            key={to}
            to={to}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: "10px 0 6px",
              color: on ? C.teal : C.muted,
              fontSize: 12,
              fontWeight: on ? 600 : 500,
            }}
          >
            <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
            {label}
          </Go>
        );
      })}
    </nav>
  );
}

export function UserTabs({ active }: { active: string }) {
  return (
    <Tabs
      active={active}
      items={[
        { to: "Home", label: "Home", icon: House },
        { to: "MyPets", label: "Pets", icon: PawPrint },
        { to: "FindVet", label: "Vets", icon: Stethoscope },
        { to: "Appointments", label: "Visits", icon: CalendarDays },
        { to: "Profile", label: "Profile", icon: User },
      ]}
    />
  );
}

export function VetTabs({ active }: { active: string }) {
  return (
    <Tabs
      active={active}
      items={[
        { to: "VetToday", label: "Today", icon: LayoutDashboard },
        { to: "VetPatients", label: "Patients", icon: Users },
        { to: "VetSchedule", label: "Schedule", icon: CalendarClock },
        { to: "VetInbox", label: "Consults", icon: Inbox },
        { to: "VetProfileEdit", label: "Profile", icon: User },
      ]}
    />
  );
}
