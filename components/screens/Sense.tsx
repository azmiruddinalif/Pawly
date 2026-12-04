/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Sense", adapted from the Tend prototype design. Edit freely.

export default function SenseScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ width: "48px", height: "48px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(195, 180, 244)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
        </span>
        {" "}
        <div style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <h1 className="d" style={{ margin: "0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
            {"Sense"}
          </h1>
          {" "}
          <p style={{ margin: "3px 0px 0px", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
            {"From Mishti's passport and journal"}
          </p>
        </div>
        {" "}
        <a aria-label="Mishti's passport" href="#Passport" data-to="Passport" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", overflow: "hidden", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px, rgb(16, 38, 31) 0px 0px 0px 4px" }}>
          <img alt="Mishti" src="/photos/pet-mishti.jpg" style={{ width: "44px", height: "44px", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
        </a>
      </header>
      {" "}
      <section style={{ marginTop: "14px", background: "rgb(195, 180, 244)", borderRadius: "26px", padding: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {"Due soon · vaccine"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "10.5px" }}>
            {"1 / 3"}
          </span>
        </div>
        {" "}
        <h2 className="d" style={{ margin: "8px 0px 0px", fontSize: "26px", lineHeight: "1.05", fontWeight: "750", letterSpacing: "-0.03em" }}>
          {"Rabies booster in 9 days"}
        </h2>
        {" "}
        <p style={{ margin: "6px 0px 0px", fontSize: "14px", lineHeight: "1.42" }}>
          {"Her one-year dose from 07 Dec 2025 runs out soon. It's a clinic visit — Dr. Farhana has Sat 6 Dec open."}
        </p>
        {" "}
        <p className="m" style={{ margin: "10px 0px 0px", fontSize: "10.5px", letterSpacing: "0.04em", color: "rgb(43, 37, 80)" }}>
          {"Why: Passport › Health stamps › Rabies"}
        </p>
        {" "}
        <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}>
          <a href="#VetProfile" data-to="VetProfile" style={{ flex: "1 1 0%", height: "46px", borderRadius: "23px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px" }}>
            {"Book Sat 6 Dec · 10:30"}
          </a>
          {" "}
          <button type="button" style={{ height: "46px", padding: "0px 16px", borderRadius: "23px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", fontWeight: "600", fontSize: "14px" }}>
            {"Remind me"}
          </button>
        </div>
      </section>
      {" "}
      <section style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "16px" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Pattern · water"}
        </span>
        {" "}
        <h2 style={{ margin: "6px 0px 0px", fontSize: "17px", fontWeight: "600" }}>
          {"Drinking more than usual"}
        </h2>
        {" "}
        <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "minmax(0px, 1fr) 112px", gap: "14px", alignItems: "end" }}>
          <p style={{ margin: "0px", fontSize: "13.5px", lineHeight: "1.42", color: "rgb(79, 94, 87)" }}>
            {"4 of the last 7 days ran high. Often the heat or extra dry food — if it lasts another week, get a check."}
          </p>
          {" "}
          <div role="img" aria-label="Water refills over 7 days, 4 days above her usual level" style={{ position: "relative", height: "52px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <span style={{ position: "absolute", left: "0px", right: "0px", bottom: "30px", borderTop: "1.5px dashed rgb(140, 154, 147)" }} />
            {" "}
            <span style={{ width: "11px", height: "30px", borderRadius: "5px", background: "rgb(201, 210, 197)" }} />
            {" "}
            <span style={{ width: "11px", height: "32px", borderRadius: "5px", background: "rgb(201, 210, 197)" }} />
            {" "}
            <span style={{ width: "11px", height: "44px", borderRadius: "5px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "40px", borderRadius: "5px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "27px", borderRadius: "5px", background: "rgb(201, 210, 197)" }} />
            {" "}
            <span style={{ width: "11px", height: "44px", borderRadius: "5px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "48px", borderRadius: "5px", background: "rgb(16, 38, 31)" }} />
          </div>
        </div>
        {" "}
        <div style={{ marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button type="button" style={{ fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)", padding: "6px 0px" }}>
            {"Keep watching"}
          </button>
          {" "}
          <a href="#Vets" data-to="Vets" style={{ fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px", padding: "6px 0px" }}>
            {"Ask a vet"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "12px 12px 12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ width: "40px", height: "40px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3.5" y="4" width="17" height="6" rx="2" />
            <path d="M6.5 10v4M10 10v5M13.5 10v4M17 10v5" />
            <path d="M12 10v10" />
          </svg>
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Brush 3× a week"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"Her winter coat change is starting"}
          </span>
        </span>
        {" "}
        <button type="button" style={{ height: "38px", padding: "0px 14px", borderRadius: "19px", background: "rgb(243, 179, 61)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {"Add"}
        </button>
      </div>
      {" "}
      <div style={{ marginTop: "14px", display: "flex", gap: "8px", overflow: "hidden" }}>
        <a href="#SenseChat" data-to="SenseChat" style={{ flex: "0 0 auto", height: "34px", padding: "0px 14px", borderRadius: "17px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", display: "flex", alignItems: "center" }}>
          {"Is tuna safe for her?"}
        </a>
        {" "}
        <a href="#SenseChat" data-to="SenseChat" style={{ flex: "0 0 auto", height: "34px", padding: "0px 14px", borderRadius: "17px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", display: "flex", alignItems: "center" }}>
          {"What about ilish?"}
        </a>
        {" "}
        <a href="#SenseChat" data-to="SenseChat" style={{ flex: "0 0 auto", height: "34px", padding: "0px 14px", borderRadius: "17px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", display: "flex", alignItems: "center" }}>
          {"Ideal weight?"}
        </a>
      </div>
      {" "}
      <a aria-label="Ask Sense about Mishti" href="#SenseChat" data-to="SenseChat" style={{ marginTop: "8px", height: "52px", borderRadius: "26px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", padding: "0px 6px 0px 18px", gap: "6px" }}>
        <span style={{ flex: "1 1 0%", minWidth: "0px", fontSize: "15px", color: "rgb(94, 109, 102)" }}>
          {"Ask anything about Mishti…"}
        </span>
        {" "}
        <span aria-hidden="true" style={{ width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
          </svg>
        </span>
        {" "}
        <span aria-hidden="true" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </span>
      </a>
      {" "}
      <p style={{ margin: "8px 0px 0px", textAlign: "center", fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
        {"Sense guides — it doesn't diagnose. Urgent? "}
        <a href="#Vets" data-to="Vets" style={{ color: "rgb(16, 38, 31)", fontWeight: "600", textDecoration: "underline" }}>
          {"Talk to a vet now"}
        </a>
      </p>
      {" "}
      <nav aria-label="Main" style={{ position: "absolute", left: "16px", right: "16px", bottom: "22px", height: "66px", borderRadius: "33px", background: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0px 9px", boxSizing: "border-box", boxShadow: "rgba(16, 38, 31, 0.25) 0px 14px 30px" }}>
        <a aria-label="Today" href="#Today" data-to="Today" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        </a>
        {" "}
        <a aria-label="Journal" href="#Journal" data-to="Journal" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6.5 3.5H18v17H6.5A2 2 0 0 1 4.5 18.5v-13a2 2 0 0 1 2-2z" />
            <path d="M8.5 8h6M8.5 12h4" />
          </svg>
        </a>
        {" "}
        <a aria-current="page" href="#Sense" data-to="Sense" style={{ height: "48px", padding: "0px 16px 0px 13px", borderRadius: "24px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px" }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
          {"Sense"}
        </a>
        {" "}
        <a aria-label="Vets" href="#Vets" data-to="Vets" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 3v5a5.5 5.5 0 0 0 11 0V3" />
            <path d="M9.5 13.5V15a5 5 0 0 0 10 0v-2.2" />
            <circle cx="19.5" cy="10.8" r="2" />
          </svg>
        </a>
        {" "}
        <a aria-label="Shop" href="#Shop" data-to="Shop" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 12.5H6.2z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
        </a>
      </nav>
    </div>
  );
}
