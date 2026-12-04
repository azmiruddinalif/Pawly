/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "OrderTracking", adapted from the Tend prototype design. Edit freely.

export default function OrderTrackingScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Close" href="#Today" data-to="Today" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {"Order TND-20481"}
        </span>
        {" "}
        <button type="button" aria-label="Get help with this order" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 17h.01" />
          </svg>
        </button>
      </div>
      {" "}
      <p className="m" style={{ margin: "16px 4px 0px", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Sunday · 29 Nov"}
      </p>
      {" "}
      <h1 className="d" style={{ margin: "4px 4px 0px", fontSize: "36px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"On the way"}
      </h1>
      {" "}
      <p style={{ margin: "6px 4px 0px", fontSize: "15px", color: "rgb(79, 94, 87)" }}>
        {"Arriving "}
        <span className="m" style={{ color: "rgb(16, 38, 31)", fontWeight: "500" }}>
          {"11:40–12:10"}
        </span>
        {" · Dhanmondi"}
      </p>
      {" "}
      <section style={{ marginTop: "14px", background: "rgb(255, 255, 255)", borderRadius: "24px", overflow: "hidden" }}>
        <div style={{ position: "relative", height: "150px" }}>
          <img alt="Courier riding a scooter through the city" src="/photos/delivery-rider.jpg" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
          {" "}
          <span style={{ position: "absolute", left: "12px", top: "12px", height: "28px", padding: "0px 11px", borderRadius: "14px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "12.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "7px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
            {"Out for delivery"}
          </span>
          {" "}
          <span className="m" style={{ position: "absolute", right: "12px", top: "12px", height: "28px", padding: "0px 11px", borderRadius: "14px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", fontSize: "12px", fontWeight: "500", display: "flex", alignItems: "center" }}>
            {"~18 min"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 12px 12px 14px" }}>
          <span className="d" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(251, 231, 188)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700" }}>
            {"R"}
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Rahim · Pawly Express"}
            </span>
            <span className="m" style={{ display: "block", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
              {"Scooter · 2.4 km away"}
            </span>
          </span>
          {" "}
          <button type="button" aria-label="Call Rahim" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="Message Rahim" style={{ width: "44px", height: "44px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
          </button>
        </div>
      </section>
      {" "}
      <ol style={{ listStyle: "none", margin: "16px 0px 0px", padding: "0px 4px" }}>
        <li style={{ display: "grid", gridTemplateColumns: "22px minmax(0px, 1fr) auto", columnGap: "12px", alignItems: "start", height: "42px" }}>
          <span style={{ position: "relative", height: "42px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "18px", bottom: "0px", width: "2px", background: "rgb(16, 38, 31)" }} />
            <span style={{ position: "relative", width: "18px", height: "18px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </span>
          {" "}
          <span style={{ fontSize: "14.5px", fontWeight: "600" }}>
            {"Order placed"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"Sat 17:51"}
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "22px minmax(0px, 1fr) auto", columnGap: "12px", alignItems: "start", height: "42px" }}>
          <span style={{ position: "relative", height: "42px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", bottom: "0px", width: "2px", background: "rgb(16, 38, 31)" }} />
            <span style={{ position: "relative", width: "18px", height: "18px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </span>
          {" "}
          <span style={{ fontSize: "14.5px", fontWeight: "600" }}>
            {"Packed at Mohammadpur hub"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"10:15"}
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "22px minmax(0px, 1fr) auto", columnGap: "12px", alignItems: "start", height: "42px" }}>
          <span style={{ position: "relative", height: "42px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", bottom: "0px", width: "2px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "absolute", top: "0px", height: "6px", width: "2px", background: "rgb(16, 38, 31)" }} />
            <span style={{ position: "relative", width: "18px", height: "18px", borderRadius: "50%", background: "rgb(243, 179, 61)", boxShadow: "rgba(243, 179, 61, 0.3) 0px 0px 0px 4px" }} />
          </span>
          {" "}
          <span style={{ fontSize: "14.5px", fontWeight: "600" }}>
            {"Out for delivery"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"11:05"}
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "22px minmax(0px, 1fr) auto", columnGap: "12px", alignItems: "start", height: "42px" }}>
          <span style={{ position: "relative", height: "42px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", height: "2px", width: "2px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "relative", width: "18px", height: "18px", borderRadius: "50%", background: "rgb(255, 255, 255)", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 2px inset" }} />
          </span>
          {" "}
          <span style={{ fontSize: "14.5px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
            {"Delivered"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"—"}
          </span>
        </li>
      </ol>
      {" "}
      <section style={{ marginTop: "8px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ display: "flex" }}>
            <img alt="" src="/photos/product-kibble.jpg" style={{ width: "40px", height: "40px", borderRadius: "12px", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
            {" "}
            <img alt="" src="/photos/product-dental-b.jpg" style={{ width: "40px", height: "40px", borderRadius: "12px", objectFit: "cover", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
            {" "}
            <img alt="" src="/photos/product-scratcher.jpg" style={{ width: "40px", height: "40px", borderRadius: "12px", objectFit: "cover", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          </span>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14px", fontWeight: "600" }}>
              {"3 items · "}
              <span className="m" style={{ fontWeight: "500" }}>
                {"৳4,920"}
              </span>
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Paid with bKash"}
            </span>
          </span>
        </div>
        {" "}
        <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid rgb(227, 232, 223)", display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5" />
            <path d="M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
          </svg>
          {" "}
          <span>
            {"Next auto-delivery "}
            <span style={{ fontWeight: "600" }}>
              {"Sun 10 Jan"}
            </span>
          </span>
          {" "}
          <span className="m" style={{ marginLeft: "auto", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"Salmon & Pea 2 kg"}
          </span>
        </div>
      </section>
      {" "}
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px" }}>
        <a href="#Today" data-to="Today" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "600" }}>
          {"Done"}
        </a>
      </div>
    </div>
  );
}
