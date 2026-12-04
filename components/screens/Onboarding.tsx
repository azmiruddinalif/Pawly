/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Onboarding", adapted from the Tend prototype design. Edit freely.

export default function OnboardingScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "60px 20px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>
          {"01 "}
          <span style={{ color: "rgb(79, 94, 87)" }}>
            {"/ 04"}
          </span>
        </span>
        {" "}
        <a href="#Today" data-to="Today" style={{ fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)", padding: "8px 0px 8px 12px" }}>
          {"Skip for now"}
        </a>
      </div>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "6px", marginTop: "8px" }}>
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {"Species"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(201, 210, 197)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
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
      <h1 className="d" style={{ margin: "28px 0px 0px", fontSize: "42px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"Who are we"}
        <br />
        {"tending?"}
      </h1>
      {" "}
      <p style={{ margin: "10px 0px 0px", fontSize: "15px", lineHeight: "1.45", color: "rgb(79, 94, 87)", maxWidth: "320px" }}>
        {"We'll shape routines, vaccine schedules and food around them."}
      </p>
      {" "}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "10px" }}>
          <button type="button" aria-pressed="true" style={{ position: "relative", height: "190px", borderRadius: "24px", overflow: "hidden", background: "rgb(213, 222, 216)", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px, rgb(243, 179, 61) 0px 0px 0px 5px", transition: "box-shadow 0.2s" }}>
            <img alt="" src="/photos/pet-mishti-2.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", right: "8px", bottom: "8px", borderRadius: "16px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", padding: "8px 12px", textAlign: "left", display: "block", transition: "background 0.2s, color 0.2s" }}>
              <span className="d" style={{ display: "block", fontSize: "20px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"Cat"}
              </span>
              {" "}
              <span style={{ display: "block", marginTop: "1px", fontSize: "12px", color: "rgb(169, 189, 179)" }}>
                {"Indoor, outdoor or both"}
              </span>
            </span>
            {" "}
            <span style={{ position: "absolute", top: "10px", right: "10px", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "190px", borderRadius: "24px", overflow: "hidden", background: "rgb(251, 231, 188)", boxShadow: "none", transition: "box-shadow 0.2s" }}>
            <img alt="" src="/photos/pet-lalu-2.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", right: "8px", bottom: "8px", borderRadius: "16px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", padding: "8px 12px", textAlign: "left", display: "block", transition: "background 0.2s, color 0.2s" }}>
              <span className="d" style={{ display: "block", fontSize: "20px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"Dog"}
              </span>
              {" "}
              <span style={{ display: "block", marginTop: "1px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
                {"Puppy to senior"}
              </span>
            </span>
            {" "}
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", gap: "10px" }}>
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "118px", borderRadius: "22px", overflow: "hidden", background: "rgb(29, 59, 48)", boxShadow: "none", transition: "box-shadow 0.2s" }}>
            <img alt="" src="/photos/pet-tia.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
            {" "}
            <span className="d" style={{ position: "absolute", left: "8px", bottom: "8px", height: "28px", padding: "0px 10px", borderRadius: "14px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "15px", fontWeight: "700", letterSpacing: "-0.01em", display: "flex", alignItems: "center", transition: "background 0.2s, color 0.2s" }}>
              {"Bird"}
            </span>
            {" "}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "118px", borderRadius: "22px", overflow: "hidden", background: "rgb(220, 235, 208)", boxShadow: "none", transition: "box-shadow 0.2s" }}>
            <img alt="" src="/photos/species-rabbit.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
            {" "}
            <span className="d" style={{ position: "absolute", left: "8px", bottom: "8px", height: "28px", padding: "0px 10px", borderRadius: "14px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "15px", fontWeight: "700", letterSpacing: "-0.01em", display: "flex", alignItems: "center", transition: "background 0.2s, color 0.2s" }}>
              {"Rabbit"}
            </span>
            {" "}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "118px", borderRadius: "22px", overflow: "hidden", background: "rgb(16, 38, 31)", boxShadow: "none", transition: "box-shadow 0.2s" }}>
            <img alt="" src="/photos/species-fish.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%", display: "block" }} />
            {" "}
            <span className="d" style={{ position: "absolute", left: "8px", bottom: "8px", height: "28px", padding: "0px 10px", borderRadius: "14px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", fontSize: "15px", fontWeight: "700", letterSpacing: "-0.01em", display: "flex", alignItems: "center", transition: "background 0.2s, color 0.2s" }}>
              {"Fish"}
            </span>
            {" "}
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "10px" }}>
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "64px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", padding: "0px 12px 0px 10px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", transition: "background 0.2s, color 0.2s" }}>
            <img alt="" src="/photos/species-reptile.jpg" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
            {" "}
            <span className="d" style={{ fontSize: "17px", fontWeight: "700", letterSpacing: "-0.02em" }}>
              {"Reptile"}
            </span>
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ position: "relative", height: "64px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", padding: "0px 12px 0px 10px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", transition: "background 0.2s, color 0.2s" }}>
            <img alt="" src="/photos/species-hamster.jpg" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
            {" "}
            <span style={{ display: "block" }}>
              <span className="d" style={{ display: "block", fontSize: "17px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"Other"}
              </span>
              {" "}
              <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
                {"Hamster, ferret…"}
              </span>
            </span>
          </button>
        </div>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <a href="#OnboardBasics" data-to="OnboardBasics" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          {"Continue with a cat"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        {" "}
        <p style={{ margin: "0px", textAlign: "center", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
          {"More than one? Add the others after setup."}
        </p>
      </div>
    </div>
  );
}
