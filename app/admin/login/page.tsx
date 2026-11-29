import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/auth";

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
          <span className="adm-mark" aria-hidden="true">
            P
          </span>
          Pawly admin
        </div>
        <h1>Sign in</h1>
        <p className="adm-muted">Manage site content and see download clicks.</p>
        <LoginForm />
      </div>
    </div>
  );
}
