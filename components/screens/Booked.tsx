/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Booked", adapted from the Tend prototype design. Edit freely.

export default function BookedScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 20px 0px" }}>
      <span style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      {" "}
      <h1 className="d" style={{ margin: "12px 0px 0px", fontSize: "34px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
        {"You're booked"}
      </h1>
      {" "}
      <p style={{ margin: "6px 0px 0px", fontSize: "14.5px", color: "rgb(79, 94, 87)" }}>
        {"Dr. Farhana will see Mishti at the clinic."}
      </p>
      {" "}
      <section style={{ position: "relative", marginTop: "16px", background: "rgb(255, 255, 255)", borderRadius: "24px" }}>
        <div style={{ padding: "16px 18px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img alt="Dr. Farhana Rahman" src="/photos/vet-farhana.jpg" style={{ width: "52px", height: "52px", flex: "0 0 auto", borderRadius: "16px", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
            {" "}
            <span style={{ minWidth: "0px" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "600" }}>
                {"Dr. Farhana Rahman"}
              </span>
              {" "}
              <span style={{ display: "block", fontSize: "13px", color: "rgb(79, 94, 87)", marginTop: "1px" }}>
                {"Clinic visit · rabies booster + check-up"}
              </span>
            </span>
          </div>
          {" "}
          <dl style={{ margin: "14px 0px 0px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "12px" }}>
            <div>
              <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
                {"Date"}
              </dt>
              <dd className="d" style={{ margin: "2px 0px 0px", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                {"Sat 6 Dec"}
              </dd>
            </div>
            <div>
              <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
                {"Time"}
              </dt>
              <dd className="m" style={{ margin: "2px 0px 0px", fontSize: "22px", fontWeight: "500" }}>
                {"10:30"}
              </dd>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
                {"Where"}
              </dt>
              <dd style={{ margin: "2px 0px 0px", fontSize: "14.5px", fontWeight: "500" }}>
                {"Pawly Partner Clinic, Road 27, Dhanmondi"}
              </dd>
            </div>
          </dl>
        </div>
        {" "}
        <div aria-hidden="true" style={{ position: "relative", height: "20px" }}>
          <span style={{ position: "absolute", left: "-10px", top: "0px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(232, 236, 228)" }} />
          {" "}
          <span style={{ position: "absolute", right: "-10px", top: "0px", width: "20px", height: "20px", borderRadius: "50%", background: "rgb(232, 236, 228)" }} />
          {" "}
          <span style={{ position: "absolute", left: "18px", right: "18px", top: "9.5px", borderTop: "1.5px dashed rgb(201, 210, 197)" }} />
        </div>
        {" "}
        <div style={{ padding: "10px 18px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Booking ID"}
            </p>
            <p className="m" style={{ margin: "3px 0px 0px", fontSize: "15px", fontWeight: "500" }}>
              {"TND-4F82"}
            </p>
          </div>
          {" "}
          <div style={{ textAlign: "right" }}>
            <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Total"}
            </p>
            <p className="d" style={{ margin: "2px 0px 0px", fontSize: "20px", fontWeight: "700" }}>
              {"৳1,500"}
            </p>
            <p style={{ margin: "0px", fontSize: "11.5px", color: "rgb(79, 94, 87)" }}>
              {"Pay at the clinic"}
            </p>
          </div>
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "8px" }}>
        <button type="button" style={{ height: "46px", borderRadius: "23px", background: "rgb(255, 255, 255)", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="5" width="16" height="15" rx="2.5" />
            <path d="M4 10h16M8.5 3v4M15.5 3v4" />
          </svg>
          {"Add to calendar"}
        </button>
        {" "}
        <button type="button" style={{ height: "46px", borderRadius: "23px", background: "rgb(255, 255, 255)", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
            <circle cx="12" cy="10" r="2.3" />
          </svg>
          {"Directions"}
        </button>
      </div>
      {" "}
      <p style={{ margin: "10px 0px 0px", fontSize: "13px", color: "rgb(79, 94, 87)", display: "flex", alignItems: "center", gap: "7px" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" />
          <path d="M10 20.5a2 2 0 0 0 4 0" />
        </svg>
        {"We'll remind you Fri 19:00 and Sat 09:00"}
      </p>
      {" "}
      <h2 style={{ margin: "16px 0px 0px", fontSize: "17px", fontWeight: "600" }}>
        {"Before you go"}
      </h2>
      {" "}
      <ul style={{ listStyle: "none", margin: "8px 0px 0px", padding: "4px 16px", background: "rgb(255, 255, 255)", borderRadius: "22px" }}>
        <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset" }} />
          {" "}
          <span style={{ fontSize: "14px" }}>
            {"Leave the carrier out tonight so she settles"}
          </span>
        </li>
        <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          {" "}
          <span style={{ fontSize: "14px" }}>
            {"Passport shared with her automatically"}
          </span>
        </li>
        <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px" }}>
          <span style={{ width: "22px", height: "22px", flex: "0 0 auto", borderRadius: "50%", boxShadow: "rgb(140, 154, 147) 0px 0px 0px 1.5px inset" }} />
          {" "}
          <span style={{ fontSize: "14px" }}>
            {"Arrive 10 min early for her weigh-in"}
          </span>
        </li>
      </ul>
      {" "}
      <a href="#Today" data-to="Today" style={{ position: "absolute", left: "20px", right: "20px", bottom: "28px", height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "600" }}>
        {"Done"}
      </a>
    </div>
  );
}
