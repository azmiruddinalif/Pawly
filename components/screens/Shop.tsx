/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Shop", adapted from the Tend prototype design. Edit freely.

export default function ShopScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "46px" }}>
        <h1 className="d" style={{ margin: "0px", fontSize: "36px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Shop"}
        </h1>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button type="button" aria-label="Shopping for Mishti. Change pet" style={{ height: "40px", padding: "0px 12px 0px 4px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "7px", fontSize: "13.5px", fontWeight: "600" }}>
            <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
            {"\r\n        For Mishti\r\n      "}
          </button>
          {" "}
          <a aria-label="Bag, 2 items" href="#Cart" data-to="Cart" style={{ position: "relative", width: "44px", height: "44px", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1.2 12.5H6.2z" />
              <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
            </svg>
            {" "}
            <span className="m" style={{ position: "absolute", top: "-2px", right: "-2px", minWidth: "20px", height: "20px", borderRadius: "10px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", fontSize: "11px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px" }}>
              {"2"}
            </span>
          </a>
        </div>
      </header>
      {" "}
      <label style={{ marginTop: "12px", height: "48px", borderRadius: "24px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "10px", padding: "0px 16px" }}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        {" "}
        <input aria-label="Search the shop" placeholder="Food, medicine, beds, clinic kit…" type="search" style={{ flex: "1 1 0%", minWidth: "0px", border: "0px", outline: "0px", background: "transparent", fontSize: "15px" }} />
      </label>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(243, 179, 61)", borderRadius: "26px", padding: "16px" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {"Running low · from her journal"}
        </span>
        {" "}
        <h2 className="d" style={{ margin: "6px 0px 0px", fontSize: "23px", lineHeight: "1.05", fontWeight: "750", letterSpacing: "-0.03em" }}>
          {"Dry food runs out in about 5 days"}
        </h2>
        {" "}
        <div style={{ marginTop: "12px", height: "8px", borderRadius: "4px", background: "rgba(16, 38, 31, 0.16)", overflow: "hidden" }}>
          <div style={{ width: "12%", height: "8px", borderRadius: "4px", background: "rgb(16, 38, 31)" }} />
        </div>
        {" "}
        <div className="m" style={{ marginTop: "6px", display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
          <span>
            {"~200 g left"}
          </span>
          <span>
            {"40 g a day"}
          </span>
        </div>
        {" "}
        <div style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "18px", padding: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
          <img alt="Salmon and pea dry food" src="/photos/product-kibble.jpg" style={{ width: "44px", height: "44px", borderRadius: "12px", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "13.5px", fontWeight: "600" }}>
              {"Salmon & Pea Adult · 2 kg"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"৳2,205 · arrives Tue 1 Dec"}
            </span>
          </span>
          {" "}
          <a href="#Product" data-to="Product" style={{ height: "40px", padding: "0px 16px", borderRadius: "20px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", fontSize: "13.5px", fontWeight: "600" }}>
            {"Reorder"}
          </a>
        </div>
      </section>
      {" "}
      <nav aria-label="Categories" style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(5, minmax(0px, 1fr))", gap: "6px" }}>
        <a href="#Category" data-to="Category" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
          <img alt="" src="/photos/product-kibble.jpg" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {"Food"}
        </a>
        {" "}
        <a href="#Category" data-to="Category" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
          <img alt="" src="/photos/product-pills.jpg" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {"Health"}
        </a>
        {" "}
        <a href="#Category" data-to="Category" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
          <img alt="" src="/photos/groom-brush.jpg" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", objectPosition: "60% 40%", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {"Groom"}
        </a>
        {" "}
        <a href="#Category" data-to="Category" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
          <img alt="" src="/photos/play-scratch.jpg" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {"Play"}
        </a>
        {" "}
        <a href="#Category" data-to="Category" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
          <img alt="" src="/photos/product-firstaid.jpg" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {"Clinic kit"}
        </a>
      </nav>
      {" "}
      <div style={{ marginTop: "18px", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ margin: "0px", fontSize: "17px", fontWeight: "600" }}>
          {"Picked for Mishti"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
          {"Adult · chicken-free · 4–5 kg"}
        </span>
      </div>
      {" "}
      <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "10px" }}>
        <a href="#Product" data-to="Product" style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "8px", display: "flex", flexDirection: "column" }}>
          <span style={{ position: "relative", height: "118px", borderRadius: "16px", overflow: "hidden", display: "block", background: "rgb(227, 232, 223)" }}>
            <img alt="Enzymatic dental gel tube" src="/photos/product-dental-b.jpg" style={{ width: "100%", height: "118px", objectFit: "cover", objectPosition: "50% 55%", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center" }}>
              {"From vet note"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Enzymatic Dental Gel, 70 g"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳850"}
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
          <span style={{ position: "relative", height: "118px", borderRadius: "16px", overflow: "hidden", display: "block", background: "rgb(227, 232, 223)" }}>
            <img alt="Cat asleep in a fluffy donut bed" src="/photos/product-bed.jpg" style={{ width: "100%", height: "118px", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", left: "8px", top: "8px", height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(255, 255, 255)", fontSize: "11px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              {"Fits Mishti"}
            </span>
          </span>
          {" "}
          <span style={{ display: "block", margin: "10px 6px 0px", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
            {"Calming Donut Bed, 60 cm"}
          </span>
          {" "}
          <span style={{ margin: "8px 6px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="m" style={{ fontSize: "14px", fontWeight: "500" }}>
              {"৳2,800"}
            </span>
            <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </span>
        </a>
      </div>
      {" "}
      <nav aria-label="Main" style={{ position: "absolute", left: "16px", right: "16px", bottom: "22px", height: "66px", borderRadius: "33px", background: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0px 9px", boxSizing: "border-box", boxShadow: "rgba(16, 38, 31, 0.25) 0px 14px 30px" }}>
        <a aria-label="Today" href="#Today" data-to="Today" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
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
        <a aria-current="page" href="#Shop" data-to="Shop" style={{ height: "48px", padding: "0px 16px 0px 13px", borderRadius: "24px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px" }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 12.5H6.2z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          {"Shop"}
        </a>
      </nav>
    </div>
  );
}
