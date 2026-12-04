/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "LogMeal", adapted from the Tend prototype design. Edit freely.

export default function LogMealScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0px", padding: "56px 20px 0px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "46px", height: "46px", borderRadius: "50%", overflow: "hidden", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px, rgb(16, 38, 31) 0px 0px 0px 4px" }}>
            <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          </span>
          {" "}
          <span style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", display: "block" }}>
            <img alt="" src="/photos/pet-lalu.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </span>
          {" "}
          <span style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", display: "block" }}>
            <img alt="" src="/photos/pet-tia.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </span>
        </div>
        {" "}
        <p className="m" style={{ margin: "24px 0px 0px", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Saturday · 28 Nov · 17:42"}
        </p>
        {" "}
        <p className="d" style={{ margin: "6px 0px 0px", fontSize: "40px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Mishti's day"}
        </p>
      </div>
      {" "}
      <a aria-label="Close and go back to Today" href="#Today" data-to="Today" style={{ position: "absolute", inset: "0px", background: "rgba(16, 38, 31, 0.55)" }} />
      {" "}
      <section role="dialog" aria-label="Log dinner" style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "640px", background: "rgb(255, 255, 255)", borderRadius: "30px 30px 0px 0px", padding: "10px 20px 0px", boxSizing: "border-box" }}>
        <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "rgb(201, 210, 197)", margin: "0px auto" }} />
        {" "}
        <div style={{ marginTop: "14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Log · Mishti"}
          </span>
          {" "}
          <a aria-label="Close" href="#Today" data-to="Today" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
        </div>
        {" "}
        <h1 className="d" style={{ margin: "4px 0px 0px", fontSize: "30px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.035em" }}>
          {"Log dinner · "}
          <span className="m" style={{ fontSize: "24px", fontWeight: "500", letterSpacing: "0px" }}>
            {"18:30"}
          </span>
        </h1>
        {" "}
        <div style={{ marginTop: "14px", background: "rgb(232, 236, 228)", borderRadius: "18px", padding: "10px", display: "flex", alignItems: "center", gap: "12px" }}>
          <img alt="Salmon and Pea dry kibble" src="/photos/product-kibble.jpg" style={{ width: "54px", height: "54px", borderRadius: "14px", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Salmon & Pea Adult Dry"}
            </span>
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"Dry · from her plan · chicken-free"}
            </span>
          </span>
          {" "}
          <button type="button" style={{ height: "34px", padding: "0px 12px", borderRadius: "17px", background: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "600" }}>
            {"Change"}
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: "0px", fontSize: "15px", fontWeight: "600" }}>
              {"Portion"}
            </p>
            {" "}
            <p className="m" style={{ margin: "2px 0px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
              {"Plan 40 g · ≈ 148 kcal"}
            </p>
          </div>
          {" "}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgb(232, 236, 228)", borderRadius: "28px", padding: "5px" }}>
            <button type="button" aria-label="Less, 5 grams" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14" />
              </svg>
            </button>
            {" "}
            <span className="d" aria-live="polite" style={{ minWidth: "74px", textAlign: "center", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.03em" }}>
              {"40"}
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                {" g"}
              </span>
            </span>
            {" "}
            <button type="button" aria-label="More, 5 grams" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
        {" "}
        <p style={{ margin: "18px 0px 0px", fontSize: "15px", fontWeight: "600" }}>
          {"How much did she eat?"}
        </p>
        {" "}
        <div role="radiogroup" aria-label="How much did she eat" style={{ marginTop: "8px", height: "46px", borderRadius: "23px", background: "rgb(232, 236, 228)", padding: "4px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))" }}>
          <button type="button" role="radio" aria-checked="true" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", transition: "background 0.2s" }}>
            {"All"}
          </button>
          <button type="button" role="radio" aria-checked="false" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "transparent", color: "rgb(79, 94, 87)", transition: "background 0.2s" }}>
            {"Most"}
          </button>
          <button type="button" role="radio" aria-checked="false" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "transparent", color: "rgb(79, 94, 87)", transition: "background 0.2s" }}>
            {"Some"}
          </button>
          <button type="button" role="radio" aria-checked="false" style={{ borderRadius: "19px", fontSize: "14px", fontWeight: "600", background: "transparent", color: "rgb(79, 94, 87)", transition: "background 0.2s" }}>
            {"None"}
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "84px minmax(0px, 1fr)", gap: "10px" }}>
          <button type="button" style={{ height: "84px", borderRadius: "18px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", fontSize: "12px", fontWeight: "600", color: "rgb(79, 94, 87)", border: "1.5px dashed rgb(140, 154, 147)", boxSizing: "border-box" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            {"Add photo"}
          </button>
          {" "}
          <label style={{ height: "84px", borderRadius: "18px", background: "rgb(232, 236, 228)", padding: "12px 14px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Note"}
            </span>
            {" "}
            <input placeholder="Anything unusual? Left some, vomited…" type="text" style={{ border: "0px", outline: "0px", background: "transparent", fontSize: "14.5px", width: "100%" }} />
          </label>
        </div>
        {" "}
        <div style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "10px" }}>
          <img alt="" src="/photos/owner-nusrat.jpg" style={{ width: "30px", height: "30px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "13.5px", color: "rgb(79, 94, 87)" }}>
            {"Logged by "}
            <strong style={{ color: "rgb(16, 38, 31)", fontWeight: "600" }}>
              {"Nusrat"}
            </strong>
            {" · now, 17:42"}
          </span>
          {" "}
          <button type="button" style={{ fontSize: "13.5px", fontWeight: "600", padding: "6px 0px" }}>
            {"Change"}
          </button>
        </div>
        {" "}
        <a href="#Today" data-to="Today" style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px", height: "56px", borderRadius: "28px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "16px", fontWeight: "600" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {"Save · marks dinner done"}
        </a>
      </section>
    </div>
  );
}
