/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "ConsultSummary", adapted from the Tend prototype design. Edit freely.

export default function ConsultSummaryScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Close summary" href="#Today" data-to="Today" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {"Consult summary"}
        </span>
        {" "}
        <button type="button" aria-label="Share summary" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12M7 8l5-5 5 5" />
            <path d="M5 13v7h14v-7" />
          </svg>
        </button>
      </div>
      {" "}
      <p className="m" style={{ margin: "16px 4px 0px", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Sat 28 Nov · 12 min · video"}
      </p>
      {" "}
      <h1 className="d" style={{ margin: "4px 4px 0px", fontSize: "32px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"Mishti's consult"}
      </h1>
      {" "}
      <div style={{ margin: "10px 4px 0px", display: "flex", alignItems: "center", gap: "10px" }}>
        <img alt="Dr. Farhana Rahman" src="/photos/vet-farhana.jpg" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
        {" "}
        <span>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Dr. Farhana Rahman"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"Feline medicine"}
          </span>
        </span>
      </div>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "16px" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Diagnosis"}
        </span>
        {" "}
        <h2 className="d" style={{ margin: "6px 0px 0px", fontSize: "21px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.025em" }}>
          {"Early gingivitis — upper gums"}
        </h2>
        {" "}
        <p style={{ margin: "6px 0px 0px", fontSize: "13.5px", lineHeight: "1.42", color: "rgb(79, 94, 87)" }}>
          {"Mild redness along the gum line. Teeth intact, no pain on touch."}
        </p>
      </section>
      {" "}
      <section style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px 16px 6px" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Plan"}
        </span>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", height: "56px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3h8l-1 13H9z" />
              <rect x="9.5" y="16" width="5" height="5" rx="1.2" />
            </svg>
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Dental gel nightly · 21:00"}
            </span>
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
              {"4 weeks · until 26 Dec"}
            </span>
          </span>
          {" "}
          <span style={{ height: "28px", padding: "0px 10px", borderRadius: "14px", background: "rgb(232, 236, 228)", fontSize: "12px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {"In routine"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", height: "56px" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2.5" />
              <path d="M4 10h16M8.5 3v4M15.5 3v4" />
            </svg>
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Re-check 03 Jan"}
            </span>
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
              {"Video or clinic"}
            </span>
          </span>
          {" "}
          <a href="#VetProfile" data-to="VetProfile" style={{ height: "34px", padding: "0px 13px", borderRadius: "17px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "12.5px", fontWeight: "600", display: "flex", alignItems: "center" }}>
            {"Book re-check"}
          </a>
        </div>
      </section>
      {" "}
      <section style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
        <img alt="Enzymatic Dental Gel tube" src="/photos/product-dental-b.jpg" style={{ width: "72px", height: "72px", flex: "0 0 auto", borderRadius: "16px", objectFit: "cover", display: "block" }} />
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span className="m" style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Prescribed"}
          </span>
          {" "}
          <span style={{ display: "block", marginTop: "2px", fontSize: "14.5px", fontWeight: "600", lineHeight: "1.25" }}>
            {"Enzymatic Dental Gel, 70 g"}
          </span>
          {" "}
          <span style={{ marginTop: "3px", display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span className="d" style={{ fontSize: "17px", fontWeight: "700" }}>
              {"৳765"}
            </span>
            <span className="m" style={{ fontSize: "11.5px", color: "rgb(79, 94, 87)", textDecoration: "line-through" }}>
              {"৳850"}
            </span>
            <span style={{ fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
              {"member"}
            </span>
          </span>
        </span>
        {" "}
        <a href="#Cart" data-to="Cart" style={{ height: "42px", padding: "0px 14px", borderRadius: "21px", background: "rgb(243, 179, 61)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center" }}>
          {"Order gel"}
        </a>
      </section>
      {" "}
      <div style={{ marginTop: "10px", height: "52px", background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "0px 10px 0px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "14px", fontWeight: "600" }}>
          {"How was Dr. Farhana?"}
        </span>
        {" "}
        <span role="group" aria-label="Rate the consult" style={{ display: "flex" }}>
          <button type="button" aria-label="1 star" style={{ width: "36px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="2 stars" style={{ width: "36px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="3 stars" style={{ width: "36px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="4 stars" style={{ width: "36px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="5 stars" style={{ width: "36px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
          </button>
        </span>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <p className="m" style={{ margin: "0px", textAlign: "center", fontSize: "11px", letterSpacing: "0.04em", color: "rgb(79, 94, 87)" }}>
          {"Covered by Plus · 1 consult left this month"}
        </p>
        {" "}
        <button type="button" style={{ height: "52px", borderRadius: "26px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", fontSize: "15px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v11M7 10l5 5 5-5" />
            <path d="M5 19h14" />
          </svg>
          {"Download PDF"}
        </button>
      </div>
    </div>
  );
}
