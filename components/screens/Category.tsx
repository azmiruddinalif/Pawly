/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Category", adapted from the Tend prototype design. Edit freely.

export default function CategoryScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", height: "46px" }}>
        <a aria-label="Back to shop" href="#Shop" data-to="Shop" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ flex: "1 1 0%", margin: "0px", fontSize: "32px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Cat food"}
        </h1>
        {" "}
        <button type="button" style={{ height: "40px", padding: "0px 14px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "6px", fontSize: "13.5px", fontWeight: "600" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
          </svg>
          {"Sort"}
        </button>
      </header>
      {" "}
      <div style={{ marginTop: "12px", height: "56px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "10px", padding: "0px 12px 0px 10px" }}>
        <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", flex: "0 0 auto" }} />
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
            {"Fits Mishti"}
          </span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
            {"Adult · chicken-free · 4.6 kg"}
          </span>
        </span>
        {" "}
        <button type="button" role="switch" aria-checked="true" aria-label="Only show food that fits Mishti" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
          <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
        </button>
      </div>
      {" "}
      <div style={{ marginTop: "10px", display: "flex", gap: "8px", overflow: "hidden" }}>
        <button type="button" aria-pressed="true" style={{ flex: "0 0 auto", height: "36px", padding: "0px 15px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "600" }}>
          {"Dry"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 15px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Wet"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 15px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Kitten"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 15px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Senior"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ flex: "0 0 auto", height: "36px", padding: "0px 15px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500" }}>
          {"Grain-free"}
        </button>
      </div>
      {" "}
      <p className="m" style={{ margin: "12px 0px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
        {"24 items · 18 fit Mishti"}
      </p>
      {" "}
      <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "10px" }}>
        <a href="#Product" data-to="Product" style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "8px", display: "flex", flexDirection: "column" }}>
          <span style={{ position: "relative", height: "124px", borderRadius: "16px", overflow: "hidden", display: "block" }}>
            <img alt="Salmon and pea dry food" src="/photos/product-kibble.jpg" style={{ width: "100%", height: "124px", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(255, 255, 255)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {"Fits"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Salmon & Pea Adult Dry"}
          </span>
          {" "}
          <span className="m" style={{ display: "block", margin: "2px 6px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"2 kg · ~47 days"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳2,450"}
            </span>
            <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </span>
        </a>
        {" "}
        <a href="#Product" data-to="Product" style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "8px", display: "flex", flexDirection: "column" }}>
          <span style={{ position: "relative", height: "124px", borderRadius: "16px", overflow: "hidden", display: "block" }}>
            <img alt="Cat eating from a bowl" src="/photos/lifestyle-eating.jpg" style={{ width: "100%", height: "124px", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(255, 255, 255)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {"Fits"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Tuna in Gravy Pouches"}
          </span>
          {" "}
          <span className="m" style={{ display: "block", margin: "2px 6px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"12 × 85 g · wet"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳1,380"}
            </span>
            <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </span>
        </a>
        {" "}
        <a href="#Product" data-to="Product" style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "8px", display: "flex", flexDirection: "column" }}>
          <span style={{ position: "relative", height: "124px", borderRadius: "16px", overflow: "hidden", display: "block" }}>
            <img alt="Omega-3 capsules spilling from a bottle" src="/photos/product-supplement.jpg" style={{ width: "100%", height: "124px", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(255, 255, 255)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {"Fits"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Omega-3 Skin & Coat"}
          </span>
          {" "}
          <span className="m" style={{ display: "block", margin: "2px 6px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"60 capsules · topper"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳1,200"}
            </span>
            <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </span>
        </a>
        {" "}
        <a href="#Product" data-to="Product" style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "8px", display: "flex", flexDirection: "column", opacity: "0.5", transition: "opacity 0.2s" }}>
          <span style={{ position: "relative", height: "124px", borderRadius: "16px", overflow: "hidden", display: "block" }}>
            <img alt="Chicken and rice dry food" src="/photos/product-kibble.jpg" style={{ width: "100%", height: "124px", objectFit: "cover", objectPosition: "20% 80%", display: "block", filter: "grayscale(1)", transform: "scale(1.4)" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(232, 236, 228)", color: "rgb(79, 94, 87)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center" }}>
              {"Contains chicken"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Chicken & Rice Indoor"}
          </span>
          {" "}
          <span className="m" style={{ display: "block", margin: "2px 6px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"2 kg · dry"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳2,150"}
            </span>
            <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </span>
        </a>
      </div>
      {" "}
      <a href="#Cart" data-to="Cart" style={{ position: "absolute", left: "16px", right: "16px", bottom: "22px", height: "62px", borderRadius: "31px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "12px", padding: "0px 8px 0px 20px", boxSizing: "border-box", boxShadow: "rgba(16, 38, 31, 0.25) 0px 14px 30px" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8h14l-1.2 12.5H6.2z" />
          <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
        </svg>
        {" "}
        <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "600" }}>
          {"Bag "}
          <span className="m" style={{ fontSize: "12px", fontWeight: "400", color: "rgb(169, 189, 179)" }}>
            {"· 2 items"}
          </span>
        </span>
        {" "}
        <span style={{ height: "46px", padding: "0px 18px", borderRadius: "23px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", fontSize: "14px", fontWeight: "600" }}>
          <span className="m" style={{ fontWeight: "500" }}>
            {"৳2,970"}
          </span>
        </span>
      </a>
    </div>
  );
}
