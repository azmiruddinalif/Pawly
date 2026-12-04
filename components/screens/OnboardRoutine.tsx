/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "OnboardRoutine", adapted from the Tend prototype design. Edit freely.

export default function OnboardRoutineScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "60px 20px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "36px" }}>
        <a href="#OnboardHealth" data-to="OnboardHealth" style={{ display: "flex", alignItems: "center", gap: "4px", height: "36px", paddingRight: "8px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {"Back"}
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>
          {"04 "}
          <span style={{ color: "rgb(79, 94, 87)" }}>
            {"/ 04"}
          </span>
        </span>
      </div>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "6px", marginTop: "8px" }}>
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Species"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Basics"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Health"}
          </p>
        </div>
        {" "}
        <div>
          <div style={{ height: "4px", borderRadius: "2px", background: "rgb(16, 38, 31)" }} />
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10.5px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {"Routine"}
          </p>
        </div>
      </div>
      {" "}
      <h1 className="d" style={{ margin: "22px 0px 0px", fontSize: "36px", lineHeight: "1.02", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"Mishti's daily rhythm"}
      </h1>
      {" "}
      <div style={{ marginTop: "14px", background: "rgb(195, 180, 244)", borderRadius: "22px", padding: "14px 16px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <span style={{ width: "34px", height: "34px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(195, 180, 244)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
            <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
          </svg>
        </span>
        {" "}
        <span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {"Sense draft"}
          </span>
          {" "}
          <span style={{ display: "block", marginTop: "3px", fontSize: "14px", lineHeight: "1.4" }}>
            <strong style={{ fontWeight: "600" }}>
              {"Drafted for a 3-year-old indoor British Shorthair."}
            </strong>
            {" Change anything — it adapts to what you log."}
          </span>
        </span>
      </div>
      {" "}
      <div style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "2px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"07:30"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Breakfast"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Wet · 40 g"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Breakfast reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"09:00"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Litter check"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Also 14:30 and 22:30"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Litter check reminders" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"12:00"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Play"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"15 min · wand or laser"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Play reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"18:30"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Dinner"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Dry · 40 g"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Dinner reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12px" }}>
            {"M·W·F"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Brushing"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Winter coat care"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Brushing reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "50px minmax(0px, 1fr) 26px 44px", alignItems: "center", columnGap: "10px", height: "56px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12px" }}>
            {"2× day"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Water refresh"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Morning and evening"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Water refresh reminders" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "10px", padding: "0px 4px" }}>
        <span style={{ display: "flex" }}>
          <img alt="" src="/photos/owner-nusrat.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="" src="/photos/member-arif.jpg" style={{ width: "28px", height: "28px", marginLeft: "-8px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 2px" }} />
        </span>
        {" "}
        <span style={{ fontSize: "13px", color: "rgb(79, 94, 87)" }}>
          {"Reminders go to "}
          <strong style={{ color: "rgb(16, 38, 31)", fontWeight: "600" }}>
            {"Nusrat & Arif"}
          </strong>
          {" · "}
          <span className="m" style={{ fontSize: "12px" }}>
            {"6 on"}
          </span>
        </span>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "30px" }}>
        <a href="#Passport" data-to="Passport" style={{ height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          {"Looks good — create passport"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
