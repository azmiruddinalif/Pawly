import { Check, Eye, Lock, Mail } from "lucide-react";
import { Body, Button, C, Divider, Field, Go, Screen, SocialRow, Top } from "./kit";

export default function SignInScreen() {
  return (
    <Screen>
      <Top title="Sign in" back="Main" />
      <Body gap={16}>
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>Welcome back</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 6 }}>Sign in to see your pets and their day.</div>
        </div>
        <Field label="Email or mobile" value="sadia.karim@mail.com" icon={Mail} />
        <Field label="Password" placeholder="Enter your password" icon={Lock} focus right={<Eye size={18} color={C.muted} aria-hidden="true" />} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8, color: C.muted }}>
            <span style={{ width: 20, height: 20, borderRadius: 6, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Check size={14} color="#fff" strokeWidth={3} aria-hidden="true" />
            </span>
            Remember me
          </span>
          <Go to="ResetPassword" style={{ color: C.teal, fontWeight: 600 }}>
            Forgot password?
          </Go>
        </div>
        <Button to="Home" style={{ flex: "none" }}>
          Sign in
        </Button>
        <Divider text="or continue with" />
        <SocialRow to="Home" />
        <div style={{ textAlign: "center", fontSize: 14, color: C.muted, marginTop: "auto" }}>
          New to Pawly?{" "}
          <Go to="SignUp" style={{ color: C.teal, fontWeight: 700 }}>
            Create an account
          </Go>
        </div>
      </Body>
    </Screen>
  );
}
