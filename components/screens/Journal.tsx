/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Journal", adapted from the Tend prototype design. Edit freely.

export default function JournalScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "46px" }}>
        <h1 className="d" style={{ margin: "0px", fontSize: "36px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Journal"}
        </h1>
        {" "}
        <button type="button" aria-label="Showing Mishti. Change pet" style={{ height: "40px", padding: "0px 12px 0px 4px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          {"\r\n      Mishti\r\n      "}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </header>
      {" "}
      <div role="tablist" aria-label="Range" style={{ marginTop: "14px", height: "42px", borderRadius: "21px", background: "rgb(255, 255, 255)", padding: "4px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))" }}>
        <button type="button" role="tab" aria-selected="false" style={{ borderRadius: "17px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Day"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="true" style={{ borderRadius: "17px", fontSize: "14px", fontWeight: "600", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)" }}>
          {"Week"}
        </button>
        {" "}
        <button type="button" role="tab" aria-selected="false" style={{ borderRadius: "17px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
          {"Month"}
        </button>
      </div>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "16px 16px 14px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 style={{ margin: "0px", fontSize: "15px", fontWeight: "600" }}>
            {"Litter rhythm"}
          </h2>
          {" "}
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"Steady · about 4 a day"}
          </span>
        </div>
        {" "}
        <div className="m" style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "44px repeat(7, minmax(0px, 1fr))", fontSize: "10.5px", color: "rgb(79, 94, 87)", textAlign: "center" }}>
          <span />
          <span>
            {"M"}
          </span>
          <span>
            {"T"}
          </span>
          <span>
            {"W"}
          </span>
          <span>
            {"T"}
          </span>
          <span>
            {"F"}
          </span>
          <span style={{ justifySelf: "center", width: "22px", height: "18px", borderRadius: "9px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", lineHeight: "18px" }}>
            {"S"}
          </span>
          <span>
            {"S"}
          </span>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "44px repeat(7, minmax(0px, 1fr))", alignItems: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {"Night"}
          </span>
          {" "}
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(201, 210, 197)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(201, 210, 197)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(201, 210, 197)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(201, 210, 197)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgb(244, 246, 241)" }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgb(201, 210, 197)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "transparent", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1.5px inset" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "44px repeat(7, minmax(0px, 1fr))", alignItems: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {"AM"}
          </span>
          {" "}
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "rgb(16, 38, 31)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "rgb(16, 38, 31)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgb(244, 246, 241)" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "transparent", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1.5px inset" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "44px repeat(7, minmax(0px, 1fr))", alignItems: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {"PM"}
          </span>
          {" "}
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "rgb(16, 38, 31)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgb(244, 246, 241)" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "transparent", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1.5px inset" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "44px repeat(7, minmax(0px, 1fr))", alignItems: "center" }}>
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {"Eve"}
          </span>
          {" "}
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(111, 138, 125)", boxShadow: "none" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgb(244, 246, 241)" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgb(255, 255, 255)", boxShadow: "rgb(243, 179, 61) 0px 0px 0px 2px inset" }} />
          </div>
          <div style={{ height: "24px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "transparent", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1.5px inset" }} />
          </div>
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "10px" }}>
        <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Weight · 6 mo"}
          </p>
          {" "}
          <p className="d" style={{ margin: "4px 0px 0px", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"4.6"}
            <span style={{ fontSize: "13px", fontWeight: "500" }}>
              {" kg"}
            </span>
          </p>
          {" "}
          <svg width="140" height="56" viewBox="0 0 140 56" role="img" aria-label="Weight rose from 4.2 to 4.6 kilograms, inside the ideal 4.2 to 4.8 band" style={{ display: "block", marginTop: "8px" }}>
            <rect x="0" y="8" width="140" height="36" rx="7" fill="#EEF1EA" />
            <path d="M4 44 30 38 56 32 82 32 108 26 134 20" fill="none" stroke="#10261F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="134" cy="20" r="4.5" fill="#F3B33D" stroke="#10261F" strokeWidth="1.5" />
          </svg>
          {" "}
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"Ideal band 4.2–4.8"}
          </p>
        </section>
        {" "}
        <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Meals finished"}
          </p>
          {" "}
          <p className="d" style={{ margin: "4px 0px 0px", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"95"}
            <span style={{ fontSize: "13px", fontWeight: "500" }}>
              {" %"}
            </span>
          </p>
          {" "}
          <div aria-hidden="true" style={{ marginTop: "8px", height: "56px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <span style={{ width: "11px", height: "56px", borderRadius: "6px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "53px", borderRadius: "6px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "56px", borderRadius: "6px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "45px", borderRadius: "6px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "56px", borderRadius: "6px", background: "rgb(16, 38, 31)" }} />
            {" "}
            <span style={{ width: "11px", height: "28px", borderRadius: "6px", background: "rgb(243, 179, 61)" }} />
            {" "}
            <span style={{ width: "11px", height: "6px", borderRadius: "6px", background: "rgb(227, 232, 223)" }} />
          </div>
          {" "}
          <p className="m" style={{ margin: "6px 0px 0px", fontSize: "10px", color: "rgb(79, 94, 87)" }}>
            {"Today: 1 of 2 so far"}
          </p>
        </section>
      </div>
      {" "}
      <a href="#Health" data-to="Health" style={{ marginTop: "10px", height: "54px", borderRadius: "20px", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", gap: "12px", padding: "0px 12px 0px 10px" }}>
        <span style={{ width: "36px", height: "36px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(232, 236, 228)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5M10 14h6M13 11v6" />
          </svg>
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Health records"}
          </span>
          <span className="m" style={{ display: "block", fontSize: "10.5px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
            {"Vaccines · meds · documents"}
          </span>
        </span>
        {" "}
        <span className="m" style={{ height: "22px", padding: "0px 8px", borderRadius: "11px", background: "rgb(251, 231, 188)", fontSize: "10.5px", display: "flex", alignItems: "center" }}>
          {"1 due"}
        </span>
        {" "}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </a>
      {" "}
      <div style={{ marginTop: "16px", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ margin: "0px", fontSize: "17px", fontWeight: "600" }}>
          {"Today"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)", display: "flex", alignItems: "center", gap: "6px" }}>
          <img alt="" src="/photos/member-arif.jpg" style={{ width: "18px", height: "18px", borderRadius: "50%", objectFit: "cover", display: "block" }} />
          {"Shared with Arif"}
        </span>
      </div>
      {" "}
      <ol style={{ listStyle: "none", margin: "8px 0px 0px", padding: "0px" }}>
        <li style={{ display: "grid", gridTemplateColumns: "46px 18px minmax(0px, 1fr)", alignItems: "start", columnGap: "8px", height: "54px" }}>
          <span className="m" style={{ fontSize: "12px", paddingTop: "2px" }}>
            {"14:30"}
          </span>
          {" "}
          <span style={{ position: "relative", height: "54px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "8px", bottom: "0px", width: "1.5px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "relative", marginTop: "4px", width: "10px", height: "10px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </span>
          {" "}
          <span>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Litter"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
              {"Normal · logged by Arif"}
            </span>
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "46px 18px minmax(0px, 1fr)", alignItems: "start", columnGap: "8px", height: "54px" }}>
          <span className="m" style={{ fontSize: "12px", paddingTop: "2px" }}>
            {"12:00"}
          </span>
          {" "}
          <span style={{ position: "relative", height: "54px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", bottom: "0px", width: "1.5px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "relative", marginTop: "4px", width: "10px", height: "10px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </span>
          {" "}
          <span>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Play"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
              {"18 min · wand toy · Nusrat"}
            </span>
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "46px 18px minmax(0px, 1fr)", alignItems: "start", columnGap: "8px", height: "54px" }}>
          <span className="m" style={{ fontSize: "12px", paddingTop: "2px" }}>
            {"09:00"}
          </span>
          {" "}
          <span style={{ position: "relative", height: "54px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", bottom: "0px", width: "1.5px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "relative", marginTop: "4px", width: "10px", height: "10px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </span>
          {" "}
          <span>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Litter"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
              {"Normal · logged by Arif"}
            </span>
          </span>
        </li>
        <li style={{ display: "grid", gridTemplateColumns: "46px 18px minmax(0px, 1fr)", alignItems: "start", columnGap: "8px", height: "54px" }}>
          <span className="m" style={{ fontSize: "12px", paddingTop: "2px" }}>
            {"07:30"}
          </span>
          {" "}
          <span style={{ position: "relative", height: "54px", display: "flex", justifyContent: "center" }}>
            <span style={{ position: "absolute", top: "0px", height: "8px", width: "1.5px", background: "rgb(201, 210, 197)" }} />
            <span style={{ position: "relative", marginTop: "4px", width: "10px", height: "10px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
          </span>
          {" "}
          <span>
            <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
              {"Breakfast"}
            </span>
            <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
              {"Wet pouch · finished · Nusrat"}
            </span>
          </span>
        </li>
      </ol>
      {" "}
      <nav aria-label="Main" style={{ position: "absolute", left: "16px", right: "16px", bottom: "22px", height: "66px", borderRadius: "33px", background: "rgb(16, 38, 31)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0px 9px", boxSizing: "border-box", boxShadow: "rgba(16, 38, 31, 0.25) 0px 14px 30px" }}>
        <a aria-label="Today" href="#Today" data-to="Today" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        </a>
        {" "}
        <a aria-current="page" href="#Journal" data-to="Journal" style={{ height: "48px", padding: "0px 16px 0px 13px", borderRadius: "24px", background: "rgb(243, 179, 61)", color: "rgb(16, 38, 31)", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px" }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6.5 3.5H18v17H6.5A2 2 0 0 1 4.5 18.5v-13a2 2 0 0 1 2-2z" />
            <path d="M8.5 8h6M8.5 12h4" />
          </svg>
          {"Journal"}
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
        <a aria-label="Shop" href="#Shop" data-to="Shop" style={{ width: "48px", height: "48px", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(169, 189, 179)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 12.5H6.2z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
        </a>
      </nav>
    </div>
  );
}
