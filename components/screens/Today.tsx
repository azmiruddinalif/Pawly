/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Today", adapted from the Tend prototype design. Edit freely.

export default function TodayScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <a aria-label="Mishti, open passport" href="#Passport" data-to="Passport" style={{ width: "46px", height: "46px", borderRadius: "50%", overflow: "hidden", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px, rgb(16, 38, 31) 0px 0px 0px 4px" }}>
            <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          </a>
          {" "}
          <button type="button" aria-label="Switch to Lalu" style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", display: "block" }}>
            <img alt="" src="/photos/pet-lalu.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          </button>
          {" "}
          <button type="button" aria-label="Switch to Tia" style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", display: "block" }}>
            <img alt="" src="/photos/pet-tia.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          </button>
          {" "}
          <a aria-label="Add a pet" href="#Onboarding" data-to="Onboarding" style={{ width: "38px", height: "38px", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", color: "rgb(79, 94, 87)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </a>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <a aria-label="Inbox, 2 new" href="#Notifications" data-to="Notifications" style={{ position: "relative", width: "46px", height: "46px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" />
              <path d="M10 20.5a2 2 0 0 0 4 0" />
            </svg>
            {" "}
            <span style={{ position: "absolute", top: "10px", right: "11px", width: "9px", height: "9px", borderRadius: "50%", background: "rgb(194, 68, 31)", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          </a>
          {" "}
          <a aria-label="Nusrat, your profile" href="#Profile" data-to="Profile" style={{ width: "46px", height: "46px", borderRadius: "50%", overflow: "hidden", display: "block" }}>
            <img alt="" src="/photos/owner-nusrat.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          </a>
        </div>
      </header>
      {" "}
      <div style={{ marginTop: "22px" }}>
        <p className="m" style={{ margin: "0px", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Saturday · 28 Nov · 17:42"}
        </p>
        {" "}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: "6px" }}>
          <h1 className="d" style={{ margin: "0px", fontSize: "40px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
            {"Mishti's day"}
          </h1>
          {" "}
          <a href="#Routine" data-to="Routine" style={{ margin: "0px 0px 4px", fontSize: "14px", color: "rgb(79, 94, 87)", display: "flex", alignItems: "center", gap: "3px" }}>
            <strong style={{ color: "rgb(16, 38, 31)", fontWeight: "600" }}>
              {"4"}
            </strong>
            {" of 7 done"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
      {" "}
      <div style={{ position: "relative", width: "280px", height: "280px", margin: "14px auto 0px" }}>
        <svg width="280" height="280" viewBox="0 0 280 280" role="img" aria-label="24-hour routine ring. Done: breakfast 07:30, litter 09:00, play 12:00, litter 14:30. Next: dinner 18:30. Later: dental gel 21:00, litter 22:30.">
          <circle cx="140" cy="140" r="114" fill="none" stroke="#FFFFFF" strokeWidth="30" />
          <circle cx="140" cy="140" r="96" fill="none" stroke="#C9D2C5" strokeWidth="2" />
          <circle cx="140" cy="140" r="96" fill="none" stroke="#10261F" strokeWidth="3" strokeLinecap="round" strokeDasharray="444.9 603.2" transform="rotate(-90 140 140)" />
          <g fontSize="10" fill="#4F5E57" textAnchor="middle" style={{ fontFamily: "var(--font-mono), monospace" }}>
            <text x="140" y="61.5">
              {"00"}
            </text>
            <text x="222" y="143.5">
              {"06"}
            </text>
            <text x="140" y="225.5">
              {"12"}
            </text>
            <text x="58" y="143.5">
              {"18"}
            </text>
          </g>
          <circle cx="245.3" cy="183.6" r="11" fill="#10261F" />
          <path d="M240.8 184.1l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="220.6" cy="220.6" r="11" fill="#10261F" />
          <path d="M216.1 221.1l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="254" r="11" fill="#10261F" />
          <path d="M135.5 254.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70.6" cy="230.4" r="11" fill="#10261F" />
          <path d="M66.1 230.9l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="27" cy="125.1" r="19" fill="none" stroke="#F3B33D" strokeWidth="2" opacity=".55" />
          <circle cx="27" cy="125.1" r="14" fill="#F3B33D" />
          <circle cx="27" cy="125.1" r="4" fill="#10261F" />
          <circle cx="59.4" cy="59.4" r="9.5" fill="#FFFFFF" stroke="#10261F" strokeWidth="2" />
          <circle cx="96.4" cy="34.7" r="9.5" fill="#FFFFFF" stroke="#10261F" strokeWidth="2" />
          <path d="M41.3 147.8 9.4 150.3" stroke="#10261F" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="9.4" cy="150.3" r="3.5" fill="#10261F" />
        </svg>
        {" "}
        <div style={{ position: "absolute", inset: "0px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Next · 18:30"}
          </span>
          {" "}
          <span className="d" style={{ fontSize: "34px", fontWeight: "750", letterSpacing: "-0.04em", lineHeight: "1.05", marginTop: "3px" }}>
            {"Dinner"}
          </span>
          {" "}
          <span style={{ fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "2px" }}>
            {"in 48 min · 40 g dry"}
          </span>
          {" "}
          <a href="#LogMeal" data-to="LogMeal" style={{ marginTop: "10px", height: "34px", padding: "0px 14px", borderRadius: "17px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {"Mark done"}
          </a>
        </div>
      </div>
      {" "}
      <div className="m" style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "8px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          {"Done"}
        </span>
        {" "}
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
          {"Next"}
        </span>
        {" "}
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px", background: "rgb(255, 255, 255)" }} />
          {"Later"}
        </span>
        {" "}
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "12px", height: "2px", background: "rgb(16, 38, 31)" }} />
          {"Now"}
        </span>
      </div>
      {" "}
      <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "8px" }}>
        <a href="#LogMeal" data-to="LogMeal" style={{ height: "74px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "12.5px", fontWeight: "600" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11.5h18a9 9 0 0 1-18 0z" />
            <path d="M8.5 8c0-1.3 1-1.8 1-3M12.5 8c0-1.3 1-1.8 1-3M16.5 8c0-1.3 1-1.8 1-3" />
          </svg>
          {"Food"}
        </a>
        {" "}
        <button type="button" style={{ height: "74px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "12.5px", fontWeight: "600" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z" />
          </svg>
          {"Water"}
        </button>
        {" "}
        <button type="button" style={{ height: "74px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "12.5px", fontWeight: "600" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10h18l-1.6 8.6a1.2 1.2 0 0 1-1.2 1H5.8a1.2 1.2 0 0 1-1.2-1z" />
            <path d="M8 13.8h.01M12 15.2h.01M16 13.8h.01" />
          </svg>
          {"Litter"}
        </button>
        {" "}
        <button type="button" style={{ height: "74px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "12.5px", fontWeight: "600" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="6.5" cy="10" r="1.8" />
            <circle cx="10" cy="6" r="1.8" />
            <circle cx="14.5" cy="6" r="1.8" />
            <circle cx="18" cy="10" r="1.8" />
            <path d="M7.5 17.5c0-3 2.2-5.5 4.5-5.5s4.5 2.5 4.5 5.5c0 1.6-1.2 2.5-2.6 2.5-1 0-1.3-.5-1.9-.5s-.9.5-1.9.5c-1.4 0-2.6-.9-2.6-2.5z" />
          </svg>
          {"Play"}
        </button>
      </div>
      {" "}
      <a href="#Sense" data-to="Sense" style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "12px", background: "rgb(195, 180, 244)", borderRadius: "22px", padding: "14px 14px 14px 16px", color: "rgb(16, 38, 31)" }}>
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21v-9" />
              <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
              <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
            </svg>
            <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {"Sense · due soon"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", marginTop: "5px", fontSize: "15.5px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Rabies booster in 9 days. Dr. Farhana is free Sat 6 Dec."}
          </span>
        </span>
        {" "}
        <span style={{ width: "40px", height: "40px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </span>
      </a>
      {" "}
      <nav aria-label="Main" style={{ position: "absolute", left: "16px", right: "16px", bottom: "22px", height: "66px", borderRadius: "33px", background: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0px 9px", boxSizing: "border-box", boxShadow: "rgba(16, 38, 31, 0.25) 0px 14px 30px" }}>
        <a aria-current="page" href="#Today" data-to="Today" style={{ height: "48px", padding: "0px 16px 0px 13px", borderRadius: "24px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px" }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
          {"Today"}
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
