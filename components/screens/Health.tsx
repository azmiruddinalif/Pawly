/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Health", adapted from the Tend prototype design. Edit freely.

export default function HealthScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <a aria-label="Back to Journal" href="#Journal" data-to="Journal" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <div style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <h1 className="d" style={{ margin: "0px", fontSize: "28px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
            {"Health records"}
          </h1>
          {" "}
          <p className="m" style={{ margin: "3px 0px 0px", fontSize: "10.5px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Mishti · British Shorthair"}
          </p>
        </div>
        {" "}
        <img alt="Mishti" src="/photos/pet-mishti.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px, rgb(16, 38, 31) 0px 0px 0px 3.5px" }} />
      </header>
      {" "}
      <div role="tablist" aria-label="Record type" style={{ marginTop: "14px", height: "42px", borderRadius: "21px", background: "rgb(255, 255, 255)", padding: "4px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))" }}>
        <button type="button" role="tab" aria-selected="true" style={{ borderRadius: "17px", fontSize: "13.5px", fontWeight: "600", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)" }}>
          {"Overview"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ borderRadius: "17px", fontSize: "13.5px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Vaccines"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ borderRadius: "17px", fontSize: "13.5px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Meds"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ borderRadius: "17px", fontSize: "13.5px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Docs"}
        </button>
      </div>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "10px", display: "grid", gridTemplateColumns: "104px minmax(0px, 1fr)", gap: "14px", alignItems: "center" }}>
        <img alt="Cat being examined by a vet" src="/photos/vet-exam.jpg" style={{ width: "104px", height: "104px", borderRadius: "16px", objectFit: "cover", display: "block" }} />
        {" "}
        <div style={{ minWidth: "0px" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Last check-up · 28 Nov"}
          </p>
          {" "}
          <p style={{ margin: "4px 0px 0px", fontSize: "16px", fontWeight: "600" }}>
            {"Video consult"}
          </p>
          {" "}
          <p style={{ margin: "2px 0px 0px", fontSize: "13px", color: "rgb(79, 94, 87)", lineHeight: "1.35" }}>
            {"Early gingivitis · re-check 03 Jan"}
          </p>
          {" "}
          <p style={{ margin: "8px 0px 0px", display: "flex", alignItems: "center", gap: "6px", fontSize: "12.5px" }}>
            <img alt="" src="/photos/vet-farhana.jpg" style={{ width: "22px", height: "22px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
            {"Dr. Farhana Rahman"}
          </p>
        </div>
      </section>
      {" "}
      <div style={{ margin: "16px 4px 8px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 style={{ margin: "0px", fontSize: "16px", fontWeight: "600" }}>
          {"Vaccines"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
          {"4 of 5 current"}
        </span>
      </div>
      {" "}
      <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ width: "76px", height: "76px", borderRadius: "50%", boxShadow: "rgb(194, 68, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 5px inset, rgb(194, 68, 31) 0px 0px 0px 6.5px inset", color: "rgb(194, 68, 31)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(5deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "7px", letterSpacing: "0.12em" }}>
              {"DUE"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "14px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"RABIES"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "8px" }}>
              {"07 DEC"}
            </span>
          </div>
          {" "}
          <div style={{ width: "76px", height: "76px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 5px inset, rgb(16, 38, 31) 0px 0px 0px 6.5px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(-7deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "7px", letterSpacing: "0.12em" }}>
              {"DONE"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "14px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"FVRCP"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "8px" }}>
              {"03 JAN 26"}
            </span>
          </div>
          {" "}
          <div style={{ width: "76px", height: "76px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 5px inset, rgb(16, 38, 31) 0px 0px 0px 6.5px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(3deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "7px", letterSpacing: "0.12em" }}>
              {"DONE"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "14px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"FeLV"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "8px" }}>
              {"14 FEB 26"}
            </span>
          </div>
          {" "}
          <div style={{ width: "76px", height: "76px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 5px inset, rgb(16, 38, 31) 0px 0px 0px 6.5px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(-4deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "7px", letterSpacing: "0.12em" }}>
              {"DONE"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "13px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"DEWORM"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "8px" }}>
              {"02 NOV 26"}
            </span>
          </div>
        </div>
        {" "}
        <div style={{ marginTop: "12px", paddingTop: "10px", borderTop: "1px dashed rgb(201, 210, 197)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "13px", color: "rgb(79, 94, 87)" }}>
            <strong style={{ color: "rgb(194, 68, 31)", fontWeight: "600" }}>
              {"Rabies 07 Dec"}
            </strong>
            {" · not booked yet"}
          </span>
          {" "}
          <a href="#VetProfile" data-to="VetProfile" style={{ height: "32px", padding: "0px 12px", borderRadius: "16px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center" }}>
            {"Book"}
          </a>
        </div>
      </section>
      {" "}
      <div style={{ margin: "16px 4px 8px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 style={{ margin: "0px", fontSize: "16px", fontWeight: "600" }}>
          {"Current meds"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
          {"2 active"}
        </span>
      </div>
      {" "}
      <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "10px 0px" }}>
          <img alt="Enzymatic dental gel tube" src="/photos/product-dental-b.jpg" style={{ width: "44px", height: "44px", borderRadius: "12px", objectFit: "cover", display: "block" }} />
          {" "}
          <div style={{ minWidth: "0px" }}>
            <p style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600" }}>
              {"Enzymatic Dental Gel"}
            </p>
            {" "}
            <p style={{ margin: "1px 0px 0px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Nightly 21:00 · day 1 of 28"}
            </p>
            {" "}
            <div aria-hidden="true" style={{ marginTop: "6px", height: "5px", borderRadius: "3px", background: "rgb(232, 236, 228)" }}>
              <div style={{ width: "4%", minWidth: "6px", height: "5px", borderRadius: "3px", background: "rgb(243, 179, 61)" }} />
            </div>
          </div>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"27 left"}
          </span>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "10px 0px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z" />
            </svg>
          </span>
          {" "}
          <div style={{ minWidth: "0px" }}>
            <p style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600" }}>
              {"Flea & tick spot-on"}
            </p>
            {" "}
            <p style={{ margin: "1px 0px 0px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Monthly · next 15 Dec"}
            </p>
          </div>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"17 days"}
          </span>
        </div>
      </section>
      {" "}
      <div style={{ margin: "16px 4px 8px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 style={{ margin: "0px", fontSize: "16px", fontWeight: "600" }}>
          {"Documents"}
        </h2>
        {" "}
        <button type="button" style={{ fontSize: "13px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Upload"}
        </button>
      </div>
      {" "}
      <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0px, 1fr) 36px", gap: "12px", alignItems: "center", height: "56px" }}>
          <span className="m" style={{ width: "36px", height: "40px", borderRadius: "8px", background: "rgb(251, 231, 188)", fontSize: "9px", fontWeight: "500", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "5px", boxSizing: "border-box" }}>
            {"PDF"}
          </span>
          {" "}
          <div style={{ minWidth: "0px" }}>
            <p style={{ margin: "0px", fontSize: "14px", fontWeight: "600" }}>
              {"Consult notes · Dr. Farhana"}
            </p>
            <p className="m" style={{ margin: "1px 0px 0px", fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"28 Nov 2026 · 214 KB"}
            </p>
          </div>
          {" "}
          <button type="button" aria-label="Download consult notes" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0px, 1fr) 36px", gap: "12px", alignItems: "center", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ width: "36px", height: "40px", borderRadius: "8px", background: "rgb(232, 236, 228)", fontSize: "9px", fontWeight: "500", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "5px", boxSizing: "border-box" }}>
            {"PDF"}
          </span>
          {" "}
          <div style={{ minWidth: "0px" }}>
            <p style={{ margin: "0px", fontSize: "14px", fontWeight: "600" }}>
              {"Blood panel"}
            </p>
            <p className="m" style={{ margin: "1px 0px 0px", fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"14 Aug 2026 · 1.2 MB"}
            </p>
          </div>
          {" "}
          <button type="button" aria-label="Download blood panel" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
