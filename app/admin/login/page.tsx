import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/auth";
import Logo from "@/components/site/Logo";

async function AlreadySignedIn() {
  if (await isAdmin()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <div className="adm-login">
      <Suspense fallback={null}>
        <AlreadySignedIn />
      </Suspense>
      <div className="adm-login-card">
        <div className="adm-brand">
          <Logo on="light" height={28} />
          <span className="adm-tag">Admin</span>
        </div>
        <h1>Sign in</h1>
        <p className="adm-muted">Manage site content and see download clicks.</p>
        <LoginForm />
      </div>
    </div>
  );
}
