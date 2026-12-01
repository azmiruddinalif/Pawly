import { CheckCircle2, Circle, Eye, KeyRound, Lock } from "lucide-react";
import { Body, Button, C, Field, Screen, Top } from "./kit";

const RULES = [
  { t: "At least 8 characters", ok: true },
  { t: "One number", ok: true },
  { t: "One capital letter", ok: false },
];

export default function ResetPasswordScreen() {
  return (
    <Screen>
      <Top title="Reset password" back="SignIn" />
      <Body gap={16}>
        <span style={{ width: 56, height: 56, borderRadius: 18, background: C.tealSoft, color: C.teal, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 8 }}>
          <KeyRound size={26} aria-hidden="true" />
        </span>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>Create a new password</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>
            We verified your email. Choose a password you have not used before.
          </div>
        </div>
        <Field label="New password" value="••••••••••" icon={Lock} right={<Eye size={18} color={C.muted} aria-hidden="true" />} />
        <Field label="Confirm password" value="••••••••••" icon={Lock} focus right={<CheckCircle2 size={18} color={C.teal} aria-label="Passwords match" />} />
        <div style={{ display: "grid", gap: 8 }}>
          {RULES.map((r) => (
            <div key={r.t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: r.ok ? C.text : C.muted }}>
              {r.ok ? <CheckCircle2 size={16} color={C.teal} aria-hidden="true" /> : <Circle size={16} color={C.line} aria-hidden="true" />}
              {r.t}
            </div>
          ))}
        </div>
        <Button to="SignIn" style={{ flex: "none", marginTop: "auto" }}>
          Reset password
        </Button>
      </Body>
    </Screen>
  );
}
