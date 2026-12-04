/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Membership", adapted from the Tend prototype design. Edit freely.

export default function MembershipScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", boxSizing: "border-box", padding: "194px 20px 0px" }}>
      <div style={{ position: "absolute", top: "0px", left: "0px", right: "0px", height: "262px" }}>
        <img alt="A cat and a dog lying together in the grass" src="/photos/membership-hero.jpg" style={{ width: "390px", height: "262px", objectFit: "cover", objectPosition: "50% 45%", display: "block" }} />
        {" "}
        <div style={{ position: "absolute", inset: "0px", background: "linear-gradient(rgba(16, 38, 31, 0) 18%, rgba(16, 38, 31, 0.8) 62%, rgb(16, 38, 31) 100%)" }} />
      </div>
      {" "}
      <div style={{ position: "absolute", top: "56px", left: "20px", right: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Close" href="#Profile" data-to="Profile" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(16, 38, 31, 0.62)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(10px)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </a>
        {" "}
        <button type="button" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgba(16, 38, 31, 0.62)", fontSize: "13.5px", fontWeight: "600", color: "rgb(241, 244, 238)", backdropFilter: "blur(10px)" }}>
          {"Restore purchase"}
        </button>
      </div>
      {" "}
      <div style={{ position: "relative" }}>
        <p className="m" style={{ margin: "0px", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(243, 179, 61)", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
          {"Pawly membership"}
        </p>
        {" "}
        <h1 className="d" style={{ margin: "8px 0px 0px", fontSize: "38px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Care that keeps"}
          <br />
          {"up with them."}
        </h1>
        {" "}
        <p style={{ margin: "8px 0px 0px", fontSize: "14px", lineHeight: "1.4", color: "rgb(169, 189, 179)" }}>
          {"Live vets, Sense insights and member prices — for every pet at home."}
        </p>
        {" "}
        <div role="radiogroup" aria-label="Billing period" style={{ marginTop: "14px", height: "46px", borderRadius: "23px", background: "rgb(29, 59, 48)", padding: "4px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))" }}>
          <button type="button" role="radio" aria-checked="false" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "transparent", color: "rgb(169, 189, 179)", transition: "background 0.2s" }}>
            {"Monthly"}
          </button>
          {" "}
          <button type="button" role="radio" aria-checked="true" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "rgb(241, 244, 238)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", transition: "background 0.2s" }}>
            {"Yearly "}
            <span className="m" style={{ fontSize: "10px", letterSpacing: "0.04em", padding: "2px 6px", borderRadius: "8px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)" }}>
              {"2 MO FREE"}
            </span>
          </button>
        </div>
        {" "}
        <div role="radiogroup" aria-label="Plan" style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <button type="button" role="radio" aria-checked="false" style={{ width: "100%", textAlign: "left", borderRadius: "22px", padding: "13px 16px", boxSizing: "border-box", background: "rgb(29, 59, 48)", color: "rgb(241, 244, 238)", boxShadow: "none", display: "flex", gap: "12px", alignItems: "flex-start", transition: "background 0.2s, color 0.2s" }}>
            <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="d" style={{ fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                  {"Essentials"}
                </span>
                {" "}
              </span>
              {" "}
              <span style={{ display: "block", marginTop: "4px", fontSize: "13px", lineHeight: "1.4", color: "rgb(169, 189, 179)" }}>
                {"1 pet · routines, reminders and journal"}
              </span>
            </span>
            {" "}
            <span style={{ textAlign: "right", flex: "0 0 auto" }}>
              <span className="d" style={{ display: "block", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"Free"}
              </span>
              {" "}
              <span className="m" style={{ display: "block", marginTop: "2px", fontSize: "10.5px", color: "rgb(169, 189, 179)" }}>
                {"always"}
              </span>
            </span>
          </button>
          <button type="button" role="radio" aria-checked="true" style={{ width: "100%", textAlign: "left", borderRadius: "22px", padding: "13px 16px", boxSizing: "border-box", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(243, 179, 61) 0px 0px 0px 3px", display: "flex", gap: "12px", alignItems: "flex-start", transition: "background 0.2s, color 0.2s" }}>
            <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="d" style={{ fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                  {"Plus"}
                </span>
                {" "}
                <span className="m" style={{ height: "20px", padding: "0px 7px", borderRadius: "10px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", fontSize: "9.5px", letterSpacing: "0.08em", display: "inline-flex", alignItems: "center" }}>
                  {"RECOMMENDED"}
                </span>
              </span>
              {" "}
              <span style={{ display: "block", marginTop: "4px", fontSize: "13px", lineHeight: "1.4", color: "rgb(79, 94, 87)" }}>
                {"Up to 4 pets · Sense AI · 2 live vet consults a month · 10% off shop"}
              </span>
            </span>
            {" "}
            <span style={{ textAlign: "right", flex: "0 0 auto" }}>
              <span className="d" style={{ display: "block", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"৳4,990"}
              </span>
              {" "}
              <span className="m" style={{ display: "block", marginTop: "2px", fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
                {"৳416 / mo"}
              </span>
            </span>
          </button>
          <button type="button" role="radio" aria-checked="false" style={{ width: "100%", textAlign: "left", borderRadius: "22px", padding: "13px 16px", boxSizing: "border-box", background: "rgb(29, 59, 48)", color: "rgb(241, 244, 238)", boxShadow: "none", display: "flex", gap: "12px", alignItems: "flex-start", transition: "background 0.2s, color 0.2s" }}>
            <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="d" style={{ fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                  {"Pack"}
                </span>
                {" "}
              </span>
              {" "}
              <span style={{ display: "block", marginTop: "4px", fontSize: "13px", lineHeight: "1.4", color: "rgb(169, 189, 179)" }}>
                {"Unlimited pets · 4 live consults · priority booking · 15% off shop"}
              </span>
            </span>
            {" "}
            <span style={{ textAlign: "right", flex: "0 0 auto" }}>
              <span className="d" style={{ display: "block", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"৳9,990"}
              </span>
              {" "}
              <span className="m" style={{ display: "block", marginTop: "2px", fontSize: "10.5px", color: "rgb(169, 189, 179)" }}>
                {"৳833 / mo"}
              </span>
            </span>
          </button>
        </div>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <a href="#Today" data-to="Today" style={{ height: "56px", borderRadius: "28px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "600" }}>
          {"Start 14-day free trial"}
        </a>
        {" "}
        <p style={{ margin: "0px", textAlign: "center", fontSize: "12px", color: "rgb(169, 189, 179)" }}>
          {"Free until 12 Dec, then ৳4,990 a year. Cancel anytime."}
        </p>
      </div>
    </div>
  );
}
