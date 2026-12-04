/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Welcome", adapted from the Tend prototype design. Edit freely.

export default function WelcomeScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)" }}>
      <img alt="A woman hugging her golden dog in warm evening light" src="/photos/hero-welcome.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "390px", height: "500px", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
      {" "}
      <div style={{ position: "absolute", top: "0px", left: "0px", right: "0px", height: "170px", background: "linear-gradient(rgba(16, 38, 31, 0.66), rgba(16, 38, 31, 0))" }} />
      {" "}
      <header style={{ position: "absolute", top: "56px", left: "20px", right: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="d" style={{ fontSize: "36px", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.05em", color: "rgb(255, 255, 255)", display: "flex", alignItems: "flex-end", gap: "3px" }}>
          {"pawly"}
          <span style={{ display: "inline-block", width: "9px", height: "9px", borderRadius: "50%", background: "rgb(243, 179, 61)", marginBottom: "5px" }} />
        </div>
        {" "}
        <div role="group" aria-label="Language" style={{ height: "36px", padding: "3px", borderRadius: "18px", background: "rgb(255, 255, 255)", display: "flex", gap: "2px", boxSizing: "border-box" }}>
          <button type="button" aria-pressed="true" className="m" style={{ height: "30px", padding: "0px 11px", borderRadius: "15px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "11.5px", letterSpacing: "0.06em" }}>
            {"EN"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ height: "30px", padding: "0px 11px", borderRadius: "15px", fontSize: "13px", fontWeight: "600" }}>
            {"বাংলা"}
          </button>
        </div>
      </header>
      {" "}
      <div style={{ position: "absolute", left: "20px", top: "300px", background: "rgb(255, 255, 255)", borderRadius: "18px", padding: "10px 16px 10px 10px", display: "flex", alignItems: "center", gap: "10px", boxShadow: "rgba(16, 38, 31, 0.24) 0px 14px 30px" }}>
        <span style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        </span>
        {" "}
        <span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Next · 18:00"}
          </span>
          <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
            {"Evening walk"}
          </span>
        </span>
      </div>
      {" "}
      <div style={{ position: "absolute", right: "20px", top: "378px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", borderRadius: "18px", padding: "10px 16px 10px 10px", display: "flex", alignItems: "center", gap: "10px", boxShadow: "rgba(16, 38, 31, 0.3) 0px 14px 30px" }}>
        <span style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgb(29, 59, 48)", color: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        {" "}
        <span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
            {"Sat 6 Dec · 10:30"}
          </span>
          <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
            {"Booster booked"}
          </span>
        </span>
      </div>
      {" "}
      <section style={{ position: "absolute", inset: "470px 0px 0px", background: "rgb(232, 236, 228)", borderRadius: "32px 32px 0px 0px", padding: "26px 20px 0px", boxSizing: "border-box" }}>
        <p className="m" style={{ margin: "0px", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Pet care, kept in time"}
        </p>
        {" "}
        <h1 className="d" style={{ margin: "10px 0px 0px", fontSize: "36px", lineHeight: "1.02", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Every pet, every day, in good hands."}
        </h1>
        {" "}
        <p style={{ margin: "10px 0px 0px", fontSize: "15px", lineHeight: "1.45", color: "rgb(79, 94, 87)", maxWidth: "330px" }}>
          {"Routines, live vets and supplies for cats, dogs, birds and more."}
        </p>
      </section>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <a href="#SignUp" data-to="SignUp" style={{ height: "56px", borderRadius: "28px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          {"Create account"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        {" "}
        <a href="#Today" data-to="Today" style={{ height: "50px", borderRadius: "25px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "15px" }}>
          {"I already have an account"}
        </a>
      </div>
    </div>
  );
}
