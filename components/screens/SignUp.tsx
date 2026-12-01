import { Check, Eye, Lock, Mail, Phone, User } from "lucide-react";
import { Body, Button, C, Divider, Field, Go, Screen, SocialRow, Top } from "./kit";

export default function SignUpScreen() {
  return (
    <Screen>
      <Top title="Create account" back="Main" />
      <Body gap={14}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>Join Pawly</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 6 }}>One account for all your pets, from dogs to fish.</div>
        </div>
        <Field label="Full name" value="Sadia Karim" icon={User} />
        <Field label="Email" value="sadia.karim@mail.com" icon={Mail} />
        <Field label="Mobile number" value="+880 17XX XXXXXX" icon={Phone} />
        <Field label="Password" value="••••••••••" icon={Lock} focus right={<Eye size={18} color={C.muted} aria-hidden="true" />} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: C.muted }}>
          <span style={{ width: 20, height: 20, borderRadius: 6, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <Check size={14} color="#fff" strokeWidth={3} aria-hidden="true" />
          </span>
          I agree to the Terms and Privacy Policy
        </div>
        <Button to="Otp" style={{ flex: "none" }}>
          Create account
        </Button>
        <Divider text="or sign up with" />
        <SocialRow to="Otp" />
        <div style={{ textAlign: "center", fontSize: 14, color: C.muted, marginTop: "auto" }}>
          Already have an account?{" "}
          <Go to="SignIn" style={{ color: C.teal, fontWeight: 700 }}>
            Sign in
          </Go>
        </div>
      </Body>
    </Screen>
  );
}
