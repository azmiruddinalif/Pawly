/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Cart", adapted from the Tend prototype design. Edit freely.

export default function CartScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", height: "46px" }}>
        <a aria-label="Back to shop" href="#Shop" data-to="Shop" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ margin: "0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Bag"}
        </h1>
        {" "}
        <span className="m" style={{ marginTop: "8px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
          {"· 3 items"}
        </span>
      </header>
      {" "}
      <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "10px", display: "flex", gap: "12px" }}>
          <img alt="Salmon and pea dry food" src="/photos/product-kibble.jpg" style={{ width: "76px", height: "76px", borderRadius: "16px", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          {" "}
          <div style={{ flex: "1 1 0%", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <p style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600", lineHeight: "1.25" }}>
                {"Salmon & Pea Dry · 2 kg"}
              </p>
              {" "}
              <p style={{ margin: "4px 0px 0px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ height: "20px", padding: "0px 7px", borderRadius: "10px", background: "rgb(232, 236, 228)", fontSize: "11px", fontWeight: "600", display: "inline-flex", alignItems: "center" }}>
                  {"For Mishti"}
                </span>
                <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
                  {"Auto · every 6 wks"}
                </span>
              </p>
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "6px" }}>
              <span>
                <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
                  {"৳2,205"}
                </span>
                {" "}
                <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", textDecoration: "line-through" }}>
                  {"৳2,450"}
                </span>
              </span>
              {" "}
              <div style={{ display: "flex", alignItems: "center", height: "36px", borderRadius: "18px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset" }}>
                <button type="button" aria-label="One less salmon and pea" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                  </svg>
                </button>
                {" "}
                <span className="m" style={{ minWidth: "18px", textAlign: "center", fontSize: "13px" }}>
                  {"1"}
                </span>
                {" "}
                <button type="button" aria-label="One more salmon and pea" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <div style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "10px", display: "flex", gap: "12px" }}>
          <img alt="Enzymatic dental gel tube" src="/photos/product-dental-b.jpg" style={{ width: "76px", height: "76px", borderRadius: "16px", objectFit: "cover", objectPosition: "50% 55%", display: "block", flex: "0 0 auto" }} />
          {" "}
          <div style={{ flex: "1 1 0%", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <p style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600", lineHeight: "1.25" }}>
                {"Enzymatic Dental Gel · 70 g"}
              </p>
              {" "}
              <p style={{ margin: "4px 0px 0px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ height: "20px", padding: "0px 7px", borderRadius: "10px", background: "rgb(232, 236, 228)", fontSize: "11px", fontWeight: "600", display: "inline-flex", alignItems: "center" }}>
                  {"For Mishti"}
                </span>
                <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
                  {"Dr. Farhana's note"}
                </span>
              </p>
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "6px" }}>
              <span>
                <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
                  {"৳765"}
                </span>
                {" "}
                <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", textDecoration: "line-through" }}>
                  {"৳850"}
                </span>
              </span>
              {" "}
              <div style={{ display: "flex", alignItems: "center", height: "36px", borderRadius: "18px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset" }}>
                <button type="button" aria-label="One less dental gel" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                  </svg>
                </button>
                {" "}
                <span className="m" style={{ minWidth: "18px", textAlign: "center", fontSize: "13px" }}>
                  {"1"}
                </span>
                {" "}
                <button type="button" aria-label="One more dental gel" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <div style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "10px", display: "flex", gap: "12px" }}>
          <img alt="Cat on a cactus scratching post" src="/photos/product-scratcher.jpg" style={{ width: "76px", height: "76px", borderRadius: "16px", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          {" "}
          <div style={{ flex: "1 1 0%", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <p style={{ margin: "0px", fontSize: "14.5px", fontWeight: "600", lineHeight: "1.25" }}>
                {"Cactus Scratching Post"}
              </p>
              {" "}
              <p style={{ margin: "4px 0px 0px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ height: "20px", padding: "0px 7px", borderRadius: "10px", background: "rgb(232, 236, 228)", fontSize: "11px", fontWeight: "600", display: "inline-flex", alignItems: "center" }}>
                  {"For Mishti"}
                </span>
                <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
                  {"72 cm · sisal"}
                </span>
              </p>
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "6px" }}>
              <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
                {"৳1,950"}
              </span>
              {" "}
              <div style={{ display: "flex", alignItems: "center", height: "36px", borderRadius: "18px", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset" }}>
                <button type="button" aria-label="One less scratching post" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                  </svg>
                </button>
                {" "}
                <span className="m" style={{ minWidth: "18px", textAlign: "center", fontSize: "13px" }}>
                  {"1"}
                </span>
                {" "}
                <button type="button" aria-label="One more scratching post" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "10px", height: "44px", borderRadius: "16px", background: "rgb(251, 231, 188)", display: "flex", alignItems: "center", gap: "10px", padding: "0px 14px" }}>
        <span className="m" style={{ fontSize: "10px", letterSpacing: "0.1em", padding: "3px 7px", borderRadius: "8px", background: "rgb(16, 38, 31)", color: "rgb(243, 179, 61)" }}>
          {"PLUS"}
        </span>
        {" "}
        <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
          {"Plus saved you "}
          <span className="m" style={{ fontWeight: "500" }}>
            {"৳330"}
          </span>
          {" on this order"}
        </span>
      </div>
      {" "}
      <label style={{ marginTop: "10px", height: "48px", borderRadius: "24px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "10px", padding: "0px 6px 0px 16px" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z" />
          <circle cx="8" cy="8.5" r="1.4" />
        </svg>
        {" "}
        <input aria-label="Promo code" placeholder="Promo code" type="text" style={{ flex: "1 1 0%", minWidth: "0px", border: "0px", outline: "0px", background: "transparent", fontSize: "15px" }} />
        {" "}
        <button type="button" style={{ height: "36px", padding: "0px 14px", borderRadius: "18px", background: "rgb(232, 236, 228)", fontSize: "13.5px", fontWeight: "600" }}>
          {"Apply"}
        </button>
      </label>
      {" "}
      <section style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", height: "28px", alignItems: "center", fontSize: "14px" }}>
          <span style={{ color: "rgb(79, 94, 87)" }}>
            {"Subtotal"}
          </span>
          <span className="m">
            {"৳4,920"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", justifyContent: "space-between", height: "28px", alignItems: "center", fontSize: "14px" }}>
          <span style={{ color: "rgb(79, 94, 87)" }}>
            {"Delivery · Dhanmondi"}
          </span>
          <span>
            {"Free (Plus)"}
          </span>
        </div>
        {" "}
        <div style={{ marginTop: "8px", paddingTop: "10px", borderTop: "1px solid rgb(227, 232, 223)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: "15px", fontWeight: "600" }}>
            {"Total"}
          </span>
          <span className="d" style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.02em" }}>
            {"৳4,920"}
          </span>
        </div>
      </section>
      {" "}
      <div style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "102px", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "14px 16px 0px" }}>
        <a href="#Checkout" data-to="Checkout" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "16px", fontWeight: "600" }}>
          {"Checkout · "}
          <span className="m" style={{ fontWeight: "500" }}>
            {"৳4,920"}
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
