/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "WaitingRoom", adapted from the Tend prototype design. Edit freely.

export default function WaitingRoomScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Leave waiting room" href="#Vets" data-to="Vets" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(29, 59, 48)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {"Waiting room"}
        </span>
        {" "}
        <span role="img" aria-label="End-to-end encrypted" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(29, 59, 48)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </span>
      </div>
      {" "}
      <div style={{ position: "relative", marginTop: "14px", height: "262px", borderRadius: "28px", overflow: "hidden", background: "rgb(29, 59, 48)" }}>
        <img alt="Your camera preview: Mishti sitting, looking at the camera" src="/photos/pet-mishti-2.jpg" style={{ width: "100%", height: "262px", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
        {" "}
        <span className="m" style={{ position: "absolute", top: "12px", left: "12px", height: "26px", padding: "0px 10px", borderRadius: "13px", background: "rgba(11, 26, 21, 0.72)", color: "rgb(255, 255, 255)", fontSize: "11px", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
          {"Your camera"}
        </span>
        {" "}
        <span style={{ position: "absolute", left: "12px", bottom: "12px", height: "30px", padding: "0px 11px", borderRadius: "15px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", fontSize: "12.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "5px" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {"Light looks good"}
        </span>
        {" "}
        <div style={{ position: "absolute", right: "12px", bottom: "12px", display: "flex", gap: "8px" }}>
          <button type="button" aria-label="Microphone on" aria-pressed="true" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(11, 26, 21, 0.72)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </button>
          {" "}
          <button type="button" aria-label="Camera on" aria-pressed="true" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(11, 26, 21, 0.72)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="6" width="13" height="12" rx="3" />
              <path d="M16 10.5l5-3v9l-5-3z" />
            </svg>
          </button>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "12px", background: "rgb(29, 59, 48)", borderRadius: "22px", padding: "12px 16px 12px 12px", display: "flex", alignItems: "center", gap: "12px" }}>
        <img alt="Dr. Farhana Rahman" src="/photos/vet-farhana.jpg" style={{ width: "52px", height: "52px", flex: "0 0 auto", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15.5px", fontWeight: "600" }}>
            {"Dr. Farhana Rahman"}
          </span>
          {" "}
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(169, 189, 179)", marginTop: "1px" }}>
            {"Finishing her last call"}
          </span>
        </span>
        {" "}
        <span style={{ textAlign: "right" }}>
          <span className="m" style={{ display: "block", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
            {"Joins in"}
          </span>
          {" "}
          <span className="d" style={{ display: "block", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em", color: "rgb(243, 179, 61)", lineHeight: "1.05" }}>
            {"0:42"}
          </span>
        </span>
      </div>
      {" "}
      <h2 style={{ margin: "16px 0px 0px", fontSize: "15px", fontWeight: "600" }}>
        {"Shared with Dr. Farhana"}
      </h2>
      {" "}
      <div style={{ marginTop: "8px", background: "rgb(29, 59, 48)", borderRadius: "22px", padding: "0px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "48px", borderBottom: "1px solid rgb(46, 74, 63)" }}>
          <span style={{ fontSize: "14.5px" }}>
            {"Passport"}
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Share passport" style={{ position: "relative", width: "46px", height: "28px", borderRadius: "14px", background: "rgb(243, 179, 61)" }}>
            <span style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "48px", borderBottom: "1px solid rgb(46, 74, 63)" }}>
          <span style={{ fontSize: "14.5px" }}>
            {"Journal · last 7 days"}
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Share journal" style={{ position: "relative", width: "46px", height: "28px", borderRadius: "14px", background: "rgb(243, 179, 61)" }}>
            <span style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "48px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14.5px" }}>
            <span style={{ display: "flex" }}>
              <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "28px", height: "28px", borderRadius: "8px", objectFit: "cover", objectPosition: "50% 35%", display: "block", boxShadow: "rgb(29, 59, 48) 0px 0px 0px 2px" }} />
              {" "}
              <img alt="" src="/photos/pet-mishti-2.jpg" style={{ width: "28px", height: "28px", borderRadius: "8px", objectFit: "cover", objectPosition: "50% 30%", display: "block", marginLeft: "-6px", boxShadow: "rgb(29, 59, 48) 0px 0px 0px 2px" }} />
            </span>
            {"\r\n        2 photos of her gums\r\n      "}
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Share photos" style={{ position: "relative", width: "46px", height: "28px", borderRadius: "14px", background: "rgb(243, 179, 61)" }}>
            <span style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </button>
        </div>
      </div>
      {" "}
      <p className="m" style={{ margin: "14px 0px 0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
        {"Have ready"}
      </p>
      {" "}
      <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
        <span style={{ height: "36px", padding: "0px 12px", borderRadius: "18px", boxShadow: "rgb(58, 88, 76) 0px 0px 0px 1px inset", fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </svg>
          {"Good light on her mouth"}
        </span>
        {" "}
        <span style={{ height: "36px", padding: "0px 12px", borderRadius: "18px", boxShadow: "rgb(58, 88, 76) 0px 0px 0px 1px inset", fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11.5h18a9 9 0 0 1-18 0z" />
          </svg>
          {"A treat nearby"}
        </span>
      </div>
      {" "}
      <a href="#Live" data-to="Live" style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px", height: "56px", borderRadius: "28px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "16px", fontWeight: "600" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="6" width="13" height="12" rx="3" />
          <path d="M16 10.5l5-3v9l-5-3z" />
        </svg>
        {"Join consult"}
      </a>
    </div>
  );
}
