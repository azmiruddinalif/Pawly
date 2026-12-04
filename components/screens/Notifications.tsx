/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Notifications", adapted from the Tend prototype design. Edit freely.

export default function NotificationsScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <a aria-label="Back to Today" href="#Today" data-to="Today" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ flex: "1 1 0%", margin: "0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Inbox"}
        </h1>
        {" "}
        <button type="button" style={{ fontSize: "13.5px", fontWeight: "600", color: "rgb(79, 94, 87)", padding: "10px 0px 10px 8px" }}>
          {"Mark all read"}
        </button>
      </header>
      {" "}
      <div role="tablist" aria-label="Filter" style={{ marginTop: "14px", display: "flex", gap: "6px", overflow: "hidden" }}>
        <button type="button" role="tab" aria-selected="true" style={{ flex: "0 0 auto", height: "34px", padding: "0px 14px", borderRadius: "17px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "600" }}>
          {"All "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(243, 179, 61)" }}>
            {"2"}
          </span>
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ flex: "0 0 auto", height: "34px", padding: "0px 13px", borderRadius: "17px", background: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "500" }}>
          {"Care"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ flex: "0 0 auto", height: "34px", padding: "0px 13px", borderRadius: "17px", background: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "500" }}>
          {"Sense"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ flex: "0 0 auto", height: "34px", padding: "0px 13px", borderRadius: "17px", background: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "500" }}>
          {"Orders"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ flex: "0 0 auto", height: "34px", padding: "0px 13px", borderRadius: "17px", background: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "500" }}>
          {"Vet"}
        </button>
      </div>
      {" "}
      <p className="m" style={{ margin: "18px 4px 8px", fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Today"}
      </p>
      {" "}
      <ul style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexDirection: "column", gap: "4px" }}>
        <li>
          <a href="#Today" data-to="Today" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px", background: "rgb(255, 255, 255)" }}>
            <span style={{ position: "relative", width: "44px", height: "44px", display: "block" }}>
              <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
              {" "}
              <span style={{ position: "absolute", right: "-3px", bottom: "-3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(243, 179, 61)", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 11.5h18a9 9 0 0 1-18 0z" />
                </svg>
              </span>
            </span>
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
                {"Dinner in 1 hour"}
              </span>
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Mishti · 40 g dry at 18:30"}
              </span>
            </span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
              <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
                {"17:30"}
              </span>
              <span aria-label="Unread" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
            </span>
          </a>
        </li>
        <li>
          <a href="#Sense" data-to="Sense" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px", background: "rgb(255, 255, 255)" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(195, 180, 244)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21v-9" />
                <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
                <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
              </svg>
            </span>
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
                {"Rabies booster due in 9 days"}
              </span>
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Sense · Dr. Farhana is free Sat 6 Dec"}
              </span>
            </span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
              <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
                {"16:05"}
              </span>
              <span aria-label="Unread" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
            </span>
          </a>
        </li>
        <li>
          <a href="#Journal" data-to="Journal" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px" }}>
            <img alt="" src="/photos/member-arif.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "15px", fontWeight: "500" }}>
                {"Arif logged litter"}
              </span>
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Mishti · normal"}
              </span>
            </span>
            {" "}
            <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", alignSelf: "start", paddingTop: "2px" }}>
              {"14:31"}
            </span>
          </a>
        </li>
        <li>
          <a href="#OrderTracking" data-to="OrderTracking" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px" }}>
            <img alt="" src="/photos/product-kibble.jpg" style={{ width: "44px", height: "44px", borderRadius: "14px", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "15px", fontWeight: "500" }}>
                {"Order out for delivery"}
              </span>
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Pawly Express · Salmon & Pea, 2 kg"}
              </span>
            </span>
            {" "}
            <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", alignSelf: "start", paddingTop: "2px" }}>
              {"11:20"}
            </span>
          </a>
        </li>
        <li>
          <a href="#Health" data-to="Health" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px" }}>
            <img alt="" src="/photos/vet-farhana.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "15px", fontWeight: "500" }}>
                {"Dr. Farhana sent consult notes"}
              </span>
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Early gingivitis · dental gel plan"}
              </span>
            </span>
            {" "}
            <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", alignSelf: "start", paddingTop: "2px" }}>
              {"09:02"}
            </span>
          </a>
        </li>
      </ul>
      {" "}
      <p className="m" style={{ margin: "18px 4px 8px", fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Yesterday"}
      </p>
      {" "}
      <ul style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexDirection: "column", gap: "4px" }}>
        <li style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px", boxShadow: "rgb(194, 68, 31) 0px 0px 0px 1.5px inset" }}>
          <span style={{ position: "relative", width: "44px", height: "44px", display: "block" }}>
            <img alt="" src="/photos/pet-lalu.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", right: "-3px", bottom: "-3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(194, 68, 31)", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
                <path d="M12 6v7M12 18h.01" />
              </svg>
            </span>
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600", color: "rgb(194, 68, 31)" }}>
              {"Missed: Lalu's evening walk"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"18:00 · not logged by anyone"}
            </span>
          </span>
          {" "}
          <button type="button" style={{ height: "34px", padding: "0px 12px", borderRadius: "17px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13px", fontWeight: "600" }}>
            {"Log it"}
          </button>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px" }}>
          <img alt="" src="/photos/pet-tia.jpg" style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "500" }}>
              {"Arif refreshed Tia's water"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"Tia · seed topped up too"}
            </span>
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", alignSelf: "start", paddingTop: "2px" }}>
            {"20:14"}
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) auto", gap: "12px", alignItems: "center", padding: "12px", borderRadius: "20px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="6" width="18" height="13" rx="2.5" />
              <path d="M3 10h18M7 15h3" />
            </svg>
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "500" }}>
              {"Payment received · ৳499"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"Pawly Plus, December · bKash"}
            </span>
          </span>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", alignSelf: "start", paddingTop: "2px" }}>
            {"10:15"}
          </span>
        </li>
      </ul>
    </div>
  );
}
