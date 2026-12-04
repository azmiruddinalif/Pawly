/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "SignUp", adapted from the Tend prototype design. Edit freely.

export default function SignUpScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Back" href="#Welcome" data-to="Welcome" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {"Account"}
        </span>
        {" "}
        <span style={{ width: "44px" }} />
      </div>
      {" "}
      <div style={{ position: "relative", marginTop: "16px", height: "150px", borderRadius: "24px", overflow: "hidden" }}>
        <img alt="A woman carrying her cat on a porch" src="/photos/hero-cat-woman.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%", display: "block" }} />
        {" "}
        <span style={{ position: "absolute", left: "12px", bottom: "12px", height: "30px", padding: "0px 12px", borderRadius: "15px", background: "rgb(255, 255, 255)", fontSize: "12.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
          {"Free to start · no card needed"}
        </span>
      </div>
      {" "}
      <h1 className="d" style={{ margin: "20px 0px 0px", fontSize: "32px", lineHeight: "1.05", fontWeight: "750", letterSpacing: "-0.035em" }}>
        {"Create your account"}
      </h1>
      {" "}
      <p style={{ margin: "6px 0px 0px", fontSize: "14.5px", color: "rgb(79, 94, 87)" }}>
        {"We'll text a 6-digit code to verify your number."}
      </p>
      {" "}
      <label htmlFor="phone" className="m" style={{ display: "block", marginTop: "18px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Mobile number"}
      </label>
      {" "}
      <div style={{ marginTop: "6px", height: "56px", borderRadius: "18px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <span className="m" style={{ height: "56px", padding: "0px 14px", display: "flex", alignItems: "center", fontSize: "15px", fontWeight: "500", borderRight: "1px solid rgb(227, 232, 223)" }}>
          {"+880"}
        </span>
        {" "}
        <input id="phone" inputMode="numeric" placeholder="17XX XXX XXX" type="tel" style={{ flex: "1 1 0%", minWidth: "0px", height: "56px", border: "0px", outline: "0px", background: "transparent", padding: "0px 14px", fontSize: "16px", letterSpacing: "0.04em" }} />
      </div>
      {" "}
      <a href="#Onboarding" data-to="Onboarding" style={{ marginTop: "12px", height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "16px" }}>
        {"Send code"}
      </a>
      {" "}
      <div style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "12px", color: "rgb(79, 94, 87)" }}>
        <span style={{ flex: "1 1 0%", height: "1px", background: "rgb(201, 210, 197)" }} />
        {" "}
        <span className="m" style={{ fontSize: "11px", letterSpacing: "0.1em" }}>
          {"OR"}
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", height: "1px", background: "rgb(201, 210, 197)" }} />
      </div>
      {" "}
      <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <button type="button" style={{ height: "52px", borderRadius: "26px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "15px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.6 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.6-3.6-8.5S9.5 6.1 12 3.5z" />
          </svg>
          {"Continue with Google"}
        </button>
        {" "}
        <button type="button" style={{ height: "52px", borderRadius: "26px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "15px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="6.5" y="3" width="11" height="18" rx="2.5" />
            <path d="M11 18h2" />
          </svg>
          {"Continue with Apple"}
        </button>
        {" "}
        <button type="button" style={{ height: "52px", borderRadius: "26px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "15px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
            <path d="M4 7.5l8 6 8-6" />
          </svg>
          {"Continue with email"}
        </button>
      </div>
      {" "}
      <p style={{ margin: "16px 0px 0px", textAlign: "center", fontSize: "12.5px", lineHeight: "1.5", color: "rgb(79, 94, 87)" }}>
        {"By continuing you agree to Pawly's "}
        <a style={{ color: "rgb(16, 38, 31)", fontWeight: "600", textDecoration: "underline" }}>
          {"Terms"}
        </a>
        {" and "}
        <a style={{ color: "rgb(16, 38, 31)", fontWeight: "600", textDecoration: "underline" }}>
          {"Privacy Policy"}
        </a>
        {"."}
      </p>
    </div>
  );
}
