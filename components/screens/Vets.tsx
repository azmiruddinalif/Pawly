/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Vets", adapted from the Tend prototype design. Edit freely.

export default function VetsScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "46px" }}>
        <h1 className="d" style={{ margin: "0px", fontSize: "36px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Vets"}
        </h1>
        {" "}
        <a href="#Membership" data-to="Membership" style={{ height: "34px", padding: "0px 12px", borderRadius: "17px", background: "rgb(251, 231, 188)", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.1em" }}>
            {"PLUS"}
          </span>
          {"2 live consults left"}
        </a>
      </header>
      {" "}
      <label style={{ marginTop: "12px", height: "50px", borderRadius: "25px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "10px", padding: "0px 16px" }}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        {" "}
        <input aria-label="Search vets" placeholder="Symptom, specialty or clinic" type="search" style={{ flex: "1 1 0%", minWidth: "0px", border: "0px", outline: "0px", background: "transparent", fontSize: "15px" }} />
      </label>
      {" "}
      <div style={{ marginTop: "10px", display: "flex", gap: "8px", overflow: "hidden" }}>
        <button type="button" aria-pressed="true" style={{ flex: "0 0 auto", height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
          {"Available now"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Feline"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Behaviour"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Nutrition"}
        </button>
      </div>
      {" "}
      <section style={{ marginTop: "14px", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", borderRadius: "26px", padding: "18px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(243, 179, 61)", display: "flex", alignItems: "center", gap: "7px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(243, 179, 61)", boxShadow: "rgba(243, 179, 61, 0.25) 0px 0px 0px 4px" }} />
            {"Live in about 3 min"}
          </span>
          {" "}
          <span style={{ height: "26px", padding: "0px 10px", borderRadius: "13px", background: "rgb(29, 59, 48)", fontSize: "12px", fontWeight: "500", display: "flex", alignItems: "center", gap: "5px", color: "rgb(221, 230, 224)" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {"Saw Mishti in Aug"}
          </span>
        </div>
        {" "}
        <a href="#VetProfile" data-to="VetProfile" style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "14px", color: "rgb(241, 244, 238)" }}>
          <img alt="Dr. Farhana Rahman" src="/photos/vet-farhana.jpg" style={{ width: "66px", height: "66px", flex: "0 0 auto", borderRadius: "22px", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "18px", fontWeight: "600" }}>
              {"Dr. Farhana Rahman"}
            </span>
            {" "}
            <span style={{ display: "block", marginTop: "2px", fontSize: "13px", color: "rgb(169, 189, 179)" }}>
              {"Feline medicine · 11 yrs"}
            </span>
            {" "}
            <span className="m" style={{ marginTop: "5px", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "5px" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#F3B33D" aria-hidden="true">
                <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
              </svg>
              {"4.9 "}
              <span style={{ color: "rgb(169, 189, 179)" }}>
                {"· 312 reviews"}
              </span>
            </span>
          </span>
        </a>
        {" "}
        <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "6px" }}>
          <button type="button" aria-pressed="true" style={{ height: "38px", borderRadius: "12px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", fontSize: "13.5px", fontWeight: "600" }}>
            {"Now"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" className="m" style={{ height: "38px", borderRadius: "12px", boxShadow: "rgb(58, 88, 76) 0px 0px 0px 1px inset", color: "rgb(241, 244, 238)", fontSize: "13px" }}>
            {"18:20"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" className="m" style={{ height: "38px", borderRadius: "12px", boxShadow: "rgb(58, 88, 76) 0px 0px 0px 1px inset", color: "rgb(241, 244, 238)", fontSize: "13px" }}>
            {"18:40"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" className="m" style={{ height: "38px", borderRadius: "12px", boxShadow: "rgb(58, 88, 76) 0px 0px 0px 1px inset", color: "rgb(241, 244, 238)", fontSize: "13px" }}>
            {"19:00"}
          </button>
        </div>
        {" "}
        <a href="#WaitingRoom" data-to="WaitingRoom" style={{ marginTop: "12px", height: "52px", borderRadius: "26px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "15.5px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="6" width="13" height="12" rx="3" />
            <path d="M16 10.5l5-3v9l-5-3z" />
          </svg>
          {"Start video consult"}
        </a>
        {" "}
        <p style={{ margin: "8px 0px 0px", textAlign: "center", fontSize: "12px", color: "rgb(169, 189, 179)" }}>
          <span style={{ textDecoration: "line-through" }}>
            {"৳600"}
          </span>
          {" Included in Plus · passport shared when you join"}
        </p>
      </section>
      {" "}
      <div style={{ marginTop: "18px", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ margin: "0px", fontSize: "17px", fontWeight: "600" }}>
          {"Later"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
          {"Video ৳600 · clinic ৳1,000"}
        </span>
      </div>
      {" "}
      <a href="#VetProfile" data-to="VetProfile" style={{ marginTop: "8px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
        <img alt="Dr. Tanvir Hossain" src="/photos/vet-tanvir.jpg" style={{ width: "56px", height: "56px", flex: "0 0 auto", borderRadius: "18px", objectFit: "cover", objectPosition: "50% 20%", display: "block" }} />
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15.5px", fontWeight: "600" }}>
            {"Dr. Tanvir Hossain"}
          </span>
          {" "}
          <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
            {"Nutrition · video or clinic"}
          </span>
        </span>
        {" "}
        <span style={{ textAlign: "right" }}>
          <span className="m" style={{ display: "block", fontSize: "13px", fontWeight: "500" }}>
            {"19:30"}
          </span>
          {" "}
          <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)", marginTop: "2px" }}>
            {"Today"}
          </span>
        </span>
      </a>
      {" "}
      <a href="#VetProfile" data-to="VetProfile" style={{ marginTop: "8px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
        <img alt="Dr. Sadia Karim" src="/photos/vet-sadia.jpg" style={{ width: "56px", height: "56px", flex: "0 0 auto", borderRadius: "18px", objectFit: "cover", objectPosition: "50% 18%", display: "block" }} />
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15.5px", fontWeight: "600" }}>
            {"Dr. Sadia Karim"}
          </span>
          {" "}
          <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
            {"Behaviour · video"}
          </span>
        </span>
        {" "}
        <span style={{ textAlign: "right" }}>
          <span className="m" style={{ display: "block", fontSize: "13px", fontWeight: "500" }}>
            {"10:00"}
          </span>
          {" "}
          <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)", marginTop: "2px" }}>
            {"Tomorrow"}
          </span>
        </span>
      </a>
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
        <a aria-label="Sense" href="#Sense" data-to="Sense" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
        </a>
        {" "}
        <a aria-current="page" href="#Vets" data-to="Vets" style={{ height: "48px", padding: "0px 16px 0px 13px", borderRadius: "24px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px" }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 3v5a5.5 5.5 0 0 0 11 0V3" />
            <path d="M9.5 13.5V15a5 5 0 0 0 10 0v-2.2" />
            <circle cx="19.5" cy="10.8" r="2" />
          </svg>
          {"Vets"}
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
