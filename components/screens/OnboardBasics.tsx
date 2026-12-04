/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "OnboardBasics", adapted from the Tend prototype design. Edit freely.

export default function OnboardBasicsScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "60px 20px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "36px" }}>
        <a href="#Onboarding" data-to="Onboarding" style={{ display: "flex", alignItems: "center", gap: "4px", height: "36px", paddingRight: "8px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {"Back"}
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>
          {"02 "}
          <span style={{ color: "rgb(79, 94, 87)" }}>
            {"/ 04"}
          </span>
        </span>
      </div>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "6px", marginTop: "8px" }}>
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Species"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {"Basics"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(201, 210, 197)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Health"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(201, 210, 197)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Routine"}
          </p>
        </div>
      </div>
      {" "}
      <h1 className="d" style={{ margin: "22px 0px 0px", fontSize: "36px", lineHeight: "1.02", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"Tell us about her"}
      </h1>
      {" "}
      <div style={{ position: "relative", width: "128px", height: "128px", margin: "18px auto 0px" }}>
        <img alt="Mishti, a grey British Shorthair" src="/photos/pet-mishti.jpg" style={{ width: "128px", height: "128px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 4px" }} />
        {" "}
        <button type="button" aria-label="Change photo" style={{ position: "absolute", right: "-2px", bottom: "2px", width: "42px", height: "42px", borderRadius: "50%", background: "rgb(243, 179, 61)", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </button>
      </div>
      {" "}
      <div style={{ marginTop: "18px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 16px" }}>
        <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "58px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Name"}
          </span>
          {" "}
          <input type="text" defaultValue="Mishti" style={{ width: "180px", border: "0px", outline: "0px", background: "transparent", textAlign: "right", fontSize: "16px", fontWeight: "600" }} />
        </label>
        {" "}
        <button type="button" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", height: "62px", borderBottom: "1px solid rgb(227, 232, 223)", textAlign: "right" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Breed"}
          </span>
          {" "}
          <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
            <span style={{ fontSize: "15.5px", fontWeight: "600" }}>
              {"British Shorthair"}
            </span>
            {" "}
            <span style={{ height: "20px", padding: "0px 8px", borderRadius: "10px", background: "rgb(195, 180, 244)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21v-9" />
                <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
                <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
              </svg>
              {"Detected from photo"}
            </span>
          </span>
        </button>
        {" "}
        <button type="button" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", height: "58px" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Birthday"}
          </span>
          {" "}
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="m" style={{ fontSize: "15px", fontWeight: "500" }}>
              {"12 Mar 2023"}
            </span>
            <span style={{ fontSize: "13px", color: "rgb(79, 94, 87)" }}>
              {"3 yrs 8 mo"}
            </span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
              <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
            </svg>
          </span>
        </button>
      </div>
      {" "}
      <div style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", height: "64px", padding: "0px 12px 0px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Sex"}
        </span>
        {" "}
        <div role="radiogroup" aria-label="Sex" style={{ width: "200px", height: "42px", borderRadius: "21px", background: "rgb(232, 236, 228)", padding: "3px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))" }}>
          <button type="button" role="radio" aria-checked="true" style={{ borderRadius: "18px", fontSize: "14px", fontWeight: "600", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", transition: "background 0.2s" }}>
            {"Female"}
          </button>
          {" "}
          <button type="button" role="radio" aria-checked="false" style={{ borderRadius: "18px", fontSize: "14px", fontWeight: "600", background: "transparent", color: "rgb(79, 94, 87)", transition: "background 0.2s" }}>
            {"Male"}
          </button>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", height: "64px", padding: "0px 14px 0px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Spayed"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"Helps tailor food and health checks"}
          </span>
        </span>
        {" "}
        <button type="button" role="switch" aria-checked="true" aria-label="Spayed" style={{ position: "relative", width: "48px", height: "28px", flex: "0 0 auto", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
          <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
        </button>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px" }}>
        <a href="#OnboardHealth" data-to="OnboardHealth" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          {"Continue"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
