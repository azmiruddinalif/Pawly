/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Checkout", adapted from the Tend prototype design. Edit freely.

export default function CheckoutScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", height: "46px" }}>
        <a aria-label="Back to bag" href="#Cart" data-to="Cart" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ margin: "0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Checkout"}
        </h1>
      </header>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px 16px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <span style={{ width: "40px", height: "40px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
            <circle cx="12" cy="10" r="2.3" />
          </svg>
        </span>
        {" "}
        <div style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Deliver to"}
          </p>
          {" "}
          <p style={{ margin: "4px 0px 0px", fontSize: "15px", fontWeight: "600" }}>
            {"Nusrat Jahan"}
          </p>
          {" "}
          <p style={{ margin: "2px 0px 0px", fontSize: "13.5px", lineHeight: "1.4", color: "rgb(79, 94, 87)" }}>
            {"House 27, Road 9A, Dhanmondi, Dhaka 1209"}
          </p>
          {" "}
          <p className="m" style={{ margin: "4px 0px 0px", fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
            {"+880 17•• •••482"}
          </p>
        </div>
        {" "}
        <button type="button" style={{ fontSize: "13.5px", fontWeight: "600", padding: "4px 0px 8px 8px", textDecoration: "underline" }}>
          {"Change"}
        </button>
      </section>
      {" "}
      <p className="m" style={{ margin: "18px 4px 0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Delivery slot"}
      </p>
      {" "}
      <div role="radiogroup" aria-label="Delivery slot" style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", gap: "8px" }}>
        <button type="button" role="radio" aria-checked="false" style={{ height: "58px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", transition: "background 0.2s" }}>
          <span style={{ fontSize: "13px", fontWeight: "600" }}>
            {"Today"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"20:00–22:00"}
          </span>
        </button>
        <button type="button" role="radio" aria-checked="true" style={{ height: "58px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", transition: "background 0.2s" }}>
          <span style={{ fontSize: "13px", fontWeight: "600" }}>
            {"Tomorrow"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(169, 189, 179)" }}>
            {"10:00–13:00"}
          </span>
        </button>
        <button type="button" role="radio" aria-checked="false" style={{ height: "58px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", transition: "background 0.2s" }}>
          <span style={{ fontSize: "13px", fontWeight: "600" }}>
            {"Tomorrow"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"16:00–19:00"}
          </span>
        </button>
      </div>
      {" "}
      <p className="m" style={{ margin: "18px 4px 0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Pay with"}
      </p>
      {" "}
      <div role="radiogroup" aria-label="Payment method" style={{ marginTop: "8px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 14px" }}>
        <button type="button" role="radio" aria-checked="true" style={{ width: "100%", height: "56px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8V7a2 2 0 0 1 2-2h11v3" />
              <rect x="4" y="8" width="16" height="11" rx="2.5" />
              <circle cx="16" cy="13.5" r="1.3" />
            </svg>
            {" "}
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"bKash"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Pay from your bKash wallet"}
            </span>
          </span>
          {" "}
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 7px inset", transition: "box-shadow 0.2s" }} />
        </button>
        <button type="button" role="radio" aria-checked="false" style={{ width: "100%", height: "56px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8V7a2 2 0 0 1 2-2h11v3" />
              <rect x="4" y="8" width="16" height="11" rx="2.5" />
              <circle cx="16" cy="13.5" r="1.3" />
            </svg>
            {" "}
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Nagad"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Pay from your Nagad wallet"}
            </span>
          </span>
          {" "}
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", transition: "box-shadow 0.2s" }} />
        </button>
        <button type="button" role="radio" aria-checked="false" style={{ width: "100%", height: "56px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {" "}
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="6" width="18" height="12" rx="2.5" />
              <path d="M3 10h18M7 15h3" />
            </svg>
            {" "}
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Card"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Visa •••• 4421"}
            </span>
          </span>
          {" "}
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", transition: "box-shadow 0.2s" }} />
        </button>
        <button type="button" role="radio" aria-checked="false" style={{ width: "100%", height: "56px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", boxShadow: "none" }}>
          <span style={{ width: "38px", height: "38px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {" "}
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="7" width="18" height="10" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="M6.5 10v4M17.5 10v4" />
            </svg>
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Cash on delivery"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Pay the rider in cash"}
            </span>
          </span>
          {" "}
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset", transition: "box-shadow 0.2s" }} />
        </button>
      </div>
      {" "}
      <div style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", height: "64px", display: "flex", alignItems: "center", gap: "12px", padding: "0px 16px 0px 12px" }}>
        <span style={{ display: "flex" }}>
          <img alt="" src="/photos/product-kibble.jpg" style={{ width: "36px", height: "36px", borderRadius: "12px", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="" src="/photos/product-dental-b.jpg" style={{ width: "36px", height: "36px", borderRadius: "12px", objectFit: "cover", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="" src="/photos/product-scratcher.jpg" style={{ width: "36px", height: "36px", borderRadius: "12px", objectFit: "cover", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "14px", fontWeight: "600" }}>
            {"3 items"}
          </span>
          <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"Delivery free · Plus saved ৳330"}
          </span>
        </span>
        {" "}
        <span className="d" style={{ fontSize: "20px", fontWeight: "700", letterSpacing: "-0.02em" }}>
          {"৳4,920"}
        </span>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "102px", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "14px 16px 0px" }}>
        <a href="#OrderTracking" data-to="OrderTracking" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "16px", fontWeight: "600" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
          </svg>
          {"Pay ৳4,920 with bKash"}
        </a>
      </div>
    </div>
  );
}
