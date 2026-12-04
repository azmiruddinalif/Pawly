// Pawly app screen "NotificationSettings", adapted from the Tend prototype design. Edit freely.

export default function NotificationSettingsScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", height: "46px" }}>
        <a aria-label="Back to account" href="#Profile" data-to="Profile" style={{ width: "44px", height: "44px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <h1 className="d" style={{ margin: "0px", fontSize: "32px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
          {"Notifications"}
        </h1>
      </header>
      {" "}
      <p style={{ margin: "10px 4px 0px", fontSize: "13.5px", color: "rgb(79, 94, 87)" }}>
        {"For Mishti, Lalu and Tia on this phone."}
      </p>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 14px" }}>
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Routine reminders"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"15 min before each task"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Routine reminders" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14.5px", fontWeight: "600" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "rgb(195, 180, 244)" }} />
              {"Sense insights"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Only important ones"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Sense insights" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Vet & bookings"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Reminders, notes, prescriptions"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Vet and bookings" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Orders & delivery"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Dispatch, rider on the way, arrival"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Orders and delivery" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(16, 38, 31)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Household activity"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"When Arif logs a task or books a vet"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="false" aria-label="Household activity" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(201, 210, 197)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(0px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <div style={{ height: "60px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Offers"}
            </span>
            <span style={{ display: "block", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
              {"Member deals, at most weekly"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="false" aria-label="Offers" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(201, 210, 197)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(255, 255, 255)", transform: "translateX(0px)", transition: "transform 0.2s" }} />
          </button>
        </div>
      </section>
      {" "}
      <section style={{ marginTop: "12px", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", borderRadius: "22px", padding: "14px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F3B33D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span style={{ display: "block", fontSize: "14.5px", fontWeight: "600" }}>
              {"Quiet hours"}
            </span>
            <span className="m" style={{ display: "block", fontSize: "13px", marginTop: "2px" }}>
              {"23:00 – 07:00"}
            </span>
          </span>
          {" "}
          <button type="button" role="switch" aria-checked="true" aria-label="Quiet hours" style={{ position: "relative", width: "48px", height: "28px", borderRadius: "14px", background: "rgb(243, 179, 61)", transition: "background 0.2s", flex: "0 0 auto" }}>
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "22px", height: "22px", borderRadius: "50%", background: "rgb(16, 38, 31)", transform: "translateX(20px)", transition: "transform 0.2s" }} />
          </button>
        </div>
        {" "}
        <p style={{ margin: "10px 0px 0px", fontSize: "12.5px", color: "rgb(169, 189, 179)" }}>
          {"Urgent health alerts still come through."}
        </p>
      </section>
      {" "}
      <p className="m" style={{ margin: "16px 4px 0px", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
        {"Send them by"}
      </p>
      {" "}
      <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", gap: "8px" }}>
        <button type="button" aria-pressed="true" style={{ height: "46px", borderRadius: "23px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", fontSize: "14px", fontWeight: "600", transition: "background 0.2s" }}>
          {"Push"}
        </button>
        {" "}
        <button type="button" aria-pressed="true" style={{ height: "46px", borderRadius: "23px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", fontSize: "14px", fontWeight: "600", transition: "background 0.2s" }}>
          {"SMS"}
        </button>
        {" "}
        <button type="button" aria-pressed="false" style={{ height: "46px", borderRadius: "23px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "14px", fontWeight: "600", transition: "background 0.2s" }}>
          {"Email"}
        </button>
      </div>
    </div>
  );
}
