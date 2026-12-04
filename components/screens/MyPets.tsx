/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "MyPets", adapted from the Tend prototype design. Edit freely.

export default function MyPetsScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <a aria-label="Back to profile" href="#Profile" data-to="Profile" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ flex: "1 1 0%", margin: "0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Your pets"}
        </h1>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
          {"3 of 4 · Plus"}
        </span>
      </header>
      {" "}
      <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <a aria-label="Mishti, British Shorthair, 3 years. Next: dinner at 18:30" href="#Passport" data-to="Passport" style={{ position: "relative", display: "block", height: "148px", borderRadius: "24px", overflow: "hidden" }}>
          <img alt="" src="/photos/pet-mishti.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          {" "}
          <span className="m" style={{ position: "absolute", top: "12px", right: "12px", height: "28px", padding: "0px 11px", borderRadius: "14px", background: "rgb(243, 179, 61)", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
            {"Dinner · 18:30"}
          </span>
          {" "}
          <span style={{ position: "absolute", left: "12px", bottom: "12px", background: "rgb(255, 255, 255)", borderRadius: "16px", padding: "8px 12px" }}>
            <span className="d" style={{ display: "block", fontSize: "21px", fontWeight: "750", letterSpacing: "-0.03em", lineHeight: "1.05" }}>
              {"Mishti"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"British Shorthair · 3 yrs"}
            </span>
          </span>
        </a>
        {" "}
        <a aria-label="Lalu, Beagle, 5 years. Next: walk at 18:00" href="#Today" data-to="Today" style={{ position: "relative", display: "block", height: "148px", borderRadius: "24px", overflow: "hidden" }}>
          <img alt="" src="/photos/pet-lalu-2.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", display: "block" }} />
          {" "}
          <span className="m" style={{ position: "absolute", top: "12px", right: "12px", height: "28px", padding: "0px 11px", borderRadius: "14px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(243, 179, 61)" }} />
            {"Walk · 18:00"}
          </span>
          {" "}
          <span style={{ position: "absolute", left: "12px", bottom: "12px", background: "rgb(255, 255, 255)", borderRadius: "16px", padding: "8px 12px" }}>
            <span className="d" style={{ display: "block", fontSize: "21px", fontWeight: "750", letterSpacing: "-0.03em", lineHeight: "1.05" }}>
              {"Lalu"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"Beagle · 5 yrs"}
            </span>
          </span>
        </a>
        {" "}
        <a aria-label="Tia, Budgerigar, 2 years. Next: fresh water at 20:00" href="#Today" data-to="Today" style={{ position: "relative", display: "block", height: "148px", borderRadius: "24px", overflow: "hidden", background: "rgb(16, 38, 31)" }}>
          <img alt="" src="/photos/pet-tia.jpg" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", display: "block" }} />
          {" "}
          <span className="m" style={{ position: "absolute", top: "12px", right: "12px", height: "28px", padding: "0px 11px", borderRadius: "14px", background: "rgb(255, 255, 255)", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(16, 38, 31)" }} />
            {"Water · 20:00"}
          </span>
          {" "}
          <span style={{ position: "absolute", left: "12px", bottom: "12px", background: "rgb(255, 255, 255)", borderRadius: "16px", padding: "8px 12px" }}>
            <span className="d" style={{ display: "block", fontSize: "21px", fontWeight: "750", letterSpacing: "-0.03em", lineHeight: "1.05" }}>
              {"Tia"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
              {"Budgerigar · 2 yrs"}
            </span>
          </span>
        </a>
      </div>
      {" "}
      <a href="#Onboarding" data-to="Onboarding" style={{ marginTop: "10px", height: "58px", borderRadius: "20px", border: "1.5px dashed rgb(140, 154, 147)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "15px", fontWeight: "600", color: "rgb(16, 38, 31)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        {"Add a pet "}
        <span className="m" style={{ fontSize: "11px", fontWeight: "400", color: "rgb(79, 94, 87)" }}>
          {"· 1 slot left on Plus"}
        </span>
      </a>
      {" "}
      <p className="m" style={{ margin: "18px 4px 8px", fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Household"}
      </p>
      {" "}
      <section style={{ background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "14px 10px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", textAlign: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <img alt="" src="/photos/owner-nusrat.jpg" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px, rgb(243, 179, 61) 0px 0px 0px 3.5px" }} />
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            {"Nusrat"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", marginTop: "-4px" }}>
            {"Owner"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <img alt="" src="/photos/member-arif.jpg" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            {"Arif"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", marginTop: "-4px" }}>
            {"Member"}
          </span>
        </div>
        {" "}
        <button type="button" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "52px", height: "52px", borderRadius: "50%", border: "1.5px dashed rgb(140, 154, 147)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(79, 94, 87)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            {"Invite"}
          </span>
          {" "}
          <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)", marginTop: "-4px" }}>
            {"Family, sitter"}
          </span>
        </button>
      </section>
    </div>
  );
}
