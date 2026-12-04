/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Product", adapted from the Tend prototype design. Edit freely.

export default function ProductScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(255, 255, 255)" }}>
      <div style={{ position: "absolute", top: "0px", left: "0px", right: "0px", height: "310px", background: "rgb(29, 59, 48)" }}>
        <img alt="Close-up of Northfield salmon and pea kibble" src="/photos/product-kibble.jpg" style={{ width: "390px", height: "310px", objectFit: "cover", display: "block" }} />
        {" "}
        <div aria-hidden="true" style={{ position: "absolute", bottom: "42px", left: "0px", right: "0px", display: "flex", justifyContent: "center" }}>
          <span style={{ height: "18px", padding: "0px 8px", borderRadius: "9px", background: "rgba(16, 38, 31, 0.62)", display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ width: "16px", height: "5px", borderRadius: "3px", background: "rgb(255, 255, 255)" }} />
            {" "}
            <span style={{ width: "5px", height: "5px", borderRadius: "3px", background: "rgba(255, 255, 255, 0.5)" }} />
            {" "}
            <span style={{ width: "5px", height: "5px", borderRadius: "3px", background: "rgba(255, 255, 255, 0.5)" }} />
          </span>
        </div>
      </div>
      {" "}
      <div style={{ position: "absolute", top: "56px", left: "16px", right: "16px", display: "flex", justifyContent: "space-between" }}>
        <a aria-label="Back to shop" href="#Shop" data-to="Shop" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <button type="button" aria-label="Save to favourites" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
          </svg>
        </button>
      </div>
      {" "}
      <section style={{ position: "absolute", inset: "282px 0px 0px", background: "rgb(255, 255, 255)", borderRadius: "28px 28px 0px 0px", padding: "20px 20px 0px" }}>
        <p className="m" style={{ margin: "0px", fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Northfield · Cat · Dry"}
        </p>
        {" "}
        <h1 className="d" style={{ margin: "4px 0px 0px", fontSize: "27px", lineHeight: "1.05", fontWeight: "750", letterSpacing: "-0.035em" }}>
          {"Salmon & Pea Adult Dry"}
        </h1>
        {" "}
        <div style={{ marginTop: "8px", display: "flex", alignItems: "baseline", gap: "10px" }}>
          <span className="d" style={{ fontSize: "24px", fontWeight: "700", letterSpacing: "-0.02em" }}>
            {"৳2,450"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
            {"2 kg · ৳123 / 100 g"}
          </span>
          {" "}
          <span className="m" style={{ marginLeft: "auto", fontSize: "12px", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#10261F" aria-hidden="true">
              <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
            </svg>
            {"4.7"}
          </span>
        </div>
        {" "}
        <div style={{ marginTop: "12px", background: "rgb(232, 236, 228)", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "30px", height: "30px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", flex: "0 0 auto" }} />
            {" "}
            <span style={{ flex: "1 1 0%", fontSize: "14px", fontWeight: "600" }}>
              {"Checked against Mishti's passport"}
            </span>
            {" "}
            <span className="m" style={{ height: "24px", padding: "0px 9px", borderRadius: "12px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "11px", display: "flex", alignItems: "center" }}>
              {"3 / 3"}
            </span>
          </div>
          {" "}
          <ul style={{ listStyle: "none", margin: "8px 0px 0px", padding: "0px" }}>
            <li style={{ display: "flex", alignItems: "center", gap: "10px", height: "36px" }}>
              <span style={{ width: "20px", height: "20px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              {" "}
              <span style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Adult formula"}
              </span>
              <span style={{ marginLeft: "auto", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
                {"Mishti is 3 yrs"}
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px", height: "36px" }}>
              <span style={{ width: "20px", height: "20px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              {" "}
              <span style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Chicken-free"}
              </span>
              <span style={{ marginLeft: "auto", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
                {"Safe for her allergy"}
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px", height: "36px" }}>
              <span style={{ width: "20px", height: "20px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              {" "}
              <span style={{ fontSize: "14px", fontWeight: "600" }}>
                {"~47 days a bag"}
              </span>
              <span style={{ marginLeft: "auto", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
                {"42 g/day at 4.6 kg"}
              </span>
            </li>
          </ul>
        </div>
        {" "}
        <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="m" style={{ width: "44px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Size"}
          </span>
          {" "}
          <button type="button" aria-pressed="false" className="m" style={{ flex: "1 1 0%", height: "40px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500" }}>
            {"800 g"}
          </button>
          <button type="button" aria-pressed="true" className="m" style={{ flex: "1 1 0%", height: "40px", borderRadius: "20px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", fontSize: "13px", fontWeight: "500" }}>
            {"2 kg"}
          </button>
          <button type="button" aria-pressed="false" className="m" style={{ flex: "1 1 0%", height: "40px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500" }}>
            {"4 kg"}
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "10px", height: "58px", borderRadius: "18px", boxShadow: "rgb(227, 232, 223) 0px 0px 0px 1px inset", display: "flex", alignItems: "center", gap: "12px", padding: "0px 14px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5" />
            <path d="M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14px", fontWeight: "600" }}>
              {"Auto-replenish · save 10%"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Every 6 weeks, timed to her journal"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Auto-replenish" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
      </section>
      {" "}
      <div style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "102px", background: "rgb(255, 255, 255)", boxShadow: "rgb(227, 232, 223) 0px -1px 0px", boxSizing: "border-box", padding: "14px 20px 0px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
        <div style={{ height: "54px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span className="d" style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.1" }}>
            {"৳2,205"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11.5px", color: "rgb(79, 94, 87)", textDecoration: "line-through" }}>
            {"৳2,450"}
          </span>
        </div>
        {" "}
        <a href="#Cart" data-to="Cart" style={{ flex: "1 1 0%", height: "54px", borderRadius: "27px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "16px", fontWeight: "600" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 12.5H6.2z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          {"Add to bag"}
        </a>
      </div>
    </div>
  );
}
