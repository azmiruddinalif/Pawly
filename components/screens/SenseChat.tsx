/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "SenseChat", adapted from the Tend prototype design. Edit freely.

export default function SenseChatScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <a aria-label="Back to Sense" href="#Sense" data-to="Sense" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <div style={{ flex: "1 1 0%", minWidth: "0px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(195, 180, 244)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21v-9" />
              <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
              <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
            </svg>
          </span>
          {" "}
          <h1 className="d" style={{ margin: "0px", fontSize: "24px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.03em" }}>
            {"Sense"}
          </h1>
        </div>
        {" "}
        <span style={{ height: "36px", padding: "0px 12px 0px 4px", borderRadius: "18px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", fontWeight: "600" }}>
          <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          {"About Mishti\r\n    "}
        </span>
      </header>
      {" "}
      <p className="m" style={{ margin: "16px 0px 0px", textAlign: "center", fontSize: "10.5px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Today · 17:44"}
      </p>
      {" "}
      <div style={{ marginTop: "10px", display: "flex", justifyContent: "flex-end" }}>
        <p style={{ margin: "0px", maxWidth: "250px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", borderRadius: "20px 20px 6px", padding: "11px 15px", fontSize: "15px", lineHeight: "1.35" }}>
          {"Is tuna safe for her?"}
        </p>
      </div>
      {" "}
      <section style={{ marginTop: "10px", maxWidth: "322px", background: "rgb(236, 231, 252)", borderRadius: "20px 20px 20px 6px", padding: "14px 16px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {"Sense"}
          </span>
        </span>
        {" "}
        <p style={{ margin: "8px 0px 0px", fontSize: "16px", fontWeight: "600", lineHeight: "1.3" }}>
          {"Yes — as a small treat, not a meal."}
        </p>
        {" "}
        <ul style={{ margin: "8px 0px 0px", padding: "0px", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
          <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0px, 1fr)", fontSize: "14px", lineHeight: "1.4" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(16, 38, 31)", marginTop: "7px" }} />
            {"Up to 1 tsp of plain tuna in water, twice a week at most."}
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0px, 1fr)", fontSize: "14px", lineHeight: "1.4" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(16, 38, 31)", marginTop: "7px" }} />
            {"Never tuna in oil or brine — too salty and fatty."}
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0px, 1fr)", fontSize: "14px", lineHeight: "1.4" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(16, 38, 31)", marginTop: "7px" }} />
            {"Her chicken allergy doesn't affect fish."}
          </li>
        </ul>
        {" "}
        <p className="m" style={{ margin: "10px 0px 0px", fontSize: "10.5px", letterSpacing: "0.03em", color: "rgb(43, 37, 80)" }}>
          {"Based on: Passport › Allergies · Journal › Diet"}
        </p>
        {" "}
        <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
          <button type="button" style={{ height: "38px", padding: "0px 14px", borderRadius: "19px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "5px" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            {"Add as a treat"}
          </button>
          {" "}
          <a href="#Vets" data-to="Vets" style={{ height: "38px", padding: "0px 14px", borderRadius: "19px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center" }}>
            {"Ask a vet"}
          </a>
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "12px", display: "flex", justifyContent: "flex-end" }}>
        <p style={{ margin: "0px", maxWidth: "250px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", borderRadius: "20px 20px 6px", padding: "11px 15px", fontSize: "15px", lineHeight: "1.35" }}>
          {"What about ilish?"}
        </p>
      </div>
      {" "}
      <section style={{ marginTop: "10px", maxWidth: "322px", background: "rgb(236, 231, 252)", borderRadius: "20px 20px 20px 6px", padding: "14px 16px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {"Sense"}
          </span>
        </span>
        {" "}
        <p style={{ margin: "8px 0px 0px", fontSize: "16px", fontWeight: "600", lineHeight: "1.3" }}>
          {"Better to skip ilish."}
        </p>
        {" "}
        <p style={{ margin: "6px 0px 0px", fontSize: "14px", lineHeight: "1.42" }}>
          {"Its fine bones are a choking risk, and it's often salted or spiced. Plain cooked rui or tilapia flakes, fully deboned, are fine as an occasional treat."}
        </p>
      </section>
      {" "}
      <p style={{ position: "absolute", left: "16px", right: "16px", bottom: "94px", margin: "0px", textAlign: "center", fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
        {"Sense guides — it doesn't diagnose."}
      </p>
      {" "}
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px", height: "54px", borderRadius: "27px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", padding: "0px 7px 0px 18px", gap: "6px", boxShadow: "rgba(16, 38, 31, 0.08) 0px 8px 22px" }}>
        <input aria-label="Ask a follow-up about Mishti" placeholder="Ask a follow-up…" type="text" style={{ flex: "1 1 0%", minWidth: "0px", border: "0px", outline: "0px", background: "transparent", fontSize: "15px" }} />
        {" "}
        <button type="button" aria-label="Voice input" style={{ width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
          </svg>
        </button>
        {" "}
        <button type="button" aria-label="Send" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
