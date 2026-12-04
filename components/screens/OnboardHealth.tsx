// Pawly app screen "OnboardHealth", adapted from the Tend prototype design. Edit freely.

export default function OnboardHealthScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "60px 20px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "36px" }}>
        <a href="#OnboardBasics" data-to="OnboardBasics" style={{ display: "flex", alignItems: "center", gap: "4px", height: "36px", paddingRight: "8px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {"Back"}
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>
          {"03 "}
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
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Basics"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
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
        {"Her health so far"}
      </h1>
      {" "}
      <div style={{ marginTop: "14px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Weight"}
          </span>
          {" "}
          <span style={{ display: "block", marginTop: "4px", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"We'll chart it over time"}
          </span>
        </span>
        {" "}
        <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button type="button" aria-label="Decrease weight" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
          {" "}
          <span className="d" aria-live="polite" style={{ minWidth: "76px", textAlign: "center", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"4.6"}
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              {" kg"}
            </span>
          </span>
          {" "}
          <button type="button" aria-label="Increase weight" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </span>
      </div>
      {" "}
      <button type="button" style={{ marginTop: "10px", width: "100%", height: "62px", borderRadius: "22px", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", gap: "12px", padding: "0px 14px", boxSizing: "border-box", textAlign: "left" }}>
        <span style={{ width: "40px", height: "40px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </span>
        {" "}
        <span style={{ flex: "1 1 0%" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Scan vaccine card"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"We'll read the stamps for you"}
          </span>
        </span>
        {" "}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      {" "}
      <section style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "12px 16px 6px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "24px" }}>
          <h2 style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600" }}>
            {"From her card"}
          </h2>
          {" "}
          <span style={{ height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(195, 180, 244)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21v-9" />
              <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
              <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
            </svg>
            {"Read by Sense"}
          </span>
        </div>
        {" "}
        <ul style={{ listStyle: "none", margin: "6px 0px 0px", padding: "0px" }}>
          <li style={{ display: "flex", alignItems: "center", gap: "12px", height: "44px", borderTop: "1px solid rgb(227, 232, 223)" }}>
            <span style={{ width: "26px", height: "26px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "600" }}>
              {"FVRCP"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
              {"03 Jan 26"}
            </span>
            {" "}
            <button type="button" aria-label="Edit FVRCP" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20h4L19 9l-4-4L4 16z" />
              </svg>
            </button>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "12px", height: "44px", borderTop: "1px solid rgb(227, 232, 223)" }}>
            <span style={{ width: "26px", height: "26px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(194, 68, 31) 0px 0px 0px 2px inset", color: "rgb(194, 68, 31)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                <path d="M12 7v6M12 17h.01" />
              </svg>
            </span>
            {" "}
            <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "600" }}>
              {"Rabies "}
              <span className="m" style={{ fontSize: "11px", fontWeight: "500", color: "rgb(194, 68, 31)", marginLeft: "4px" }}>
                {"due 07 Dec"}
              </span>
            </span>
            {" "}
            <span className="m" style={{ fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
              {"07 Dec 25"}
            </span>
            {" "}
            <button type="button" aria-label="Edit Rabies" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20h4L19 9l-4-4L4 16z" />
              </svg>
            </button>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "12px", height: "44px", borderTop: "1px solid rgb(227, 232, 223)" }}>
            <span style={{ width: "26px", height: "26px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "600" }}>
              {"FeLV"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
              {"14 Feb 26"}
            </span>
            {" "}
            <button type="button" aria-label="Edit FeLV" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20h4L19 9l-4-4L4 16z" />
              </svg>
            </button>
          </li>
        </ul>
      </section>
      {" "}
      <p className="m" style={{ margin: "16px 0px 0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Allergies"}
      </p>
      {" "}
      <div style={{ marginTop: "8px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <button type="button" aria-pressed="true" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", transition: "background 0.2s" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {"Chicken\r\n      "}
        </button>
        <button type="button" aria-pressed="false" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", transition: "background 0.2s" }}>
          {"Beef\r\n      "}
        </button>
        <button type="button" aria-pressed="false" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", transition: "background 0.2s" }}>
          {"Fish\r\n      "}
        </button>
        <button type="button" aria-pressed="false" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", transition: "background 0.2s" }}>
          {"Grain\r\n      "}
        </button>
        {" "}
        <button type="button" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", fontSize: "13.5px", fontWeight: "600", color: "rgb(79, 94, 87)", display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {"Add"}
        </button>
      </div>
      {" "}
      <button type="button" style={{ marginTop: "12px", width: "100%", height: "52px", borderRadius: "18px", background: "rgb(255, 255, 255)", padding: "0px 16px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Conditions"}
        </span>
        {" "}
        <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "15px", fontWeight: "600" }}>
          {"None"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </button>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px" }}>
        <a href="#OnboardRoutine" data-to="OnboardRoutine" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          {"Continue"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
