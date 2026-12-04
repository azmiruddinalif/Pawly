/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Routine", adapted from the Tend prototype design. Edit freely.

export default function RoutineScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <a aria-label="Back to Today" href="#Today" data-to="Today" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ flex: "1 1 0%", margin: "0px", fontSize: "29px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Mishti's routine"}
        </h1>
        {" "}
        <button type="button" style={{ fontSize: "14px", fontWeight: "600", padding: "10px 0px 10px 8px" }}>
          {"Edit"}
        </button>
      </header>
      {" "}
      <div role="tablist" aria-label="Pet" style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
        <button type="button" role="tab" aria-selected="true" style={{ height: "36px", padding: "0px 12px 0px 4px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "7px" }}>
          <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          {"Mishti"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ height: "36px", padding: "0px 12px 0px 4px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500", display: "flex", alignItems: "center", gap: "7px" }}>
          <img alt="" src="/photos/pet-lalu.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          {"Lalu"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ height: "36px", padding: "0px 12px 0px 4px", borderRadius: "18px", background: "rgb(255, 255, 255)", fontSize: "13.5px", fontWeight: "500", display: "flex", alignItems: "center", gap: "7px" }}>
          <img alt="" src="/photos/pet-tia.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          {"Tia"}
        </button>
      </div>
      {" "}
      <div className="m" aria-label="This week" style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(7, minmax(0px, 1fr))", gap: "4px", background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "6px" }}>
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"MON"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"23"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
        </div>
        {" "}
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"TUE"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"24"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
        </div>
        {" "}
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"WED"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"25"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
        </div>
        {" "}
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"THU"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"26"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
        </div>
        {" "}
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"FRI"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"27"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
        </div>
        {" "}
        <div aria-current="date" style={{ height: "48px", borderRadius: "14px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(243, 179, 61)" }}>
            {"SAT"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"28"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
        </div>
        {" "}
        <div style={{ height: "48px", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
          <span style={{ fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"SUN"}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "500", color: "rgb(79, 94, 87)" }}>
            {"29"}
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1px inset" }} />
        </div>
      </div>
      {" "}
      <div style={{ margin: "16px 4px 6px", display: "flex", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Morning"}
        </span>
        <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
          {"2 tasks"}
        </span>
      </div>
      {" "}
      <div style={{ background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "0px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"07:30"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Breakfast"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Wet food · 1 pouch"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"09:00"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Litter"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Scoop & check"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)" }} />
          </button>
        </div>
      </div>
      {" "}
      <div style={{ margin: "14px 4px 6px", display: "flex", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Afternoon"}
        </span>
        <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
          {"2 tasks"}
        </span>
      </div>
      {" "}
      <div style={{ background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "0px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"12:00"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Play"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"15–20 min · wand toy"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"14:30"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Litter"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Scoop & check"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="false" aria-label="Reminder for 14:30 litter" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(201, 210, 197)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(0px)", transition: "transform 0.2s" }} />
          </button>
        </div>
      </div>
      {" "}
      <div style={{ margin: "14px 4px 6px", display: "flex", justifyContent: "space-between" }}>
        <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
          {"Evening"}
        </span>
        <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
          {"3 tasks"}
        </span>
      </div>
      {" "}
      <div style={{ background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "0px 14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px" }}>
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
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Reminder" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", padding: "11px 0px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px", alignSelf: "start", paddingTop: "2px" }}>
            {"21:00"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Dental gel"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Pea-sized, upper gums"}
            </span>
            {" "}
            <span className="m" style={{ marginTop: "5px", display: "inline-flex", alignItems: "center", height: "20px", padding: "0px 8px", borderRadius: "10px", background: "rgb(251, 231, 188)", fontSize: "10px", letterSpacing: "0.02em" }}>
              {"New · from Dr. Farhana · 4 weeks"}
            </span>
          </span>
          {" "}
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Reminder for 21:00 dental gel" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(16, 38, 31)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(18px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr) 28px 44px", gap: "10px", alignItems: "center", height: "54px", borderTop: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "12.5px" }}>
            {"22:30"}
          </span>
          {" "}
          <span style={{ minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Litter"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Last check of the day"}
            </span>
          </span>
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <button type="button" role="switch" aria-checked="false" aria-label="Reminder for 22:30 litter" style={{ position: "relative", width: "44px", height: "26px", borderRadius: "13px", background: "rgb(201, 210, 197)", transition: "background 0.2s" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(0px)", transition: "transform 0.2s" }} />
          </button>
        </div>
      </div>
      {" "}
      <button type="button" style={{ marginTop: "12px", width: "100%", height: "52px", borderRadius: "26px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "15px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        {"Add to routine"}
      </button>
    </div>
  );
}
