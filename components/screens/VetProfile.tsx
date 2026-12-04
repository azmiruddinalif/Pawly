/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "VetProfile", adapted from the Tend prototype design. Edit freely.

export default function VetProfileScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(255, 255, 255)" }}>
      <img alt="Dr. Farhana Rahman in her white coat" src="/photos/vet-farhana.jpg" style={{ position: "absolute", top: "0px", left: "0px", width: "390px", height: "300px", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
      {" "}
      <div style={{ position: "absolute", top: "56px", left: "16px", right: "16px", display: "flex", justifyContent: "space-between" }}>
        <a aria-label="Back to vets" href="#Vets" data-to="Vets" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <button type="button" aria-label="Save Dr. Farhana" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" />
          </svg>
        </button>
      </div>
      {" "}
      <section style={{ position: "absolute", inset: "266px 0px 0px", background: "rgb(255, 255, 255)", borderRadius: "28px 28px 0px 0px", padding: "20px 20px 0px" }}>
        <h1 className="d" style={{ margin: "0px", fontSize: "27px", lineHeight: "1.05", fontWeight: "750", letterSpacing: "-0.035em" }}>
          {"Dr. Farhana Rahman"}
        </h1>
        {" "}
        <p style={{ margin: "4px 0px 0px", fontSize: "13.5px", lineHeight: "1.4", color: "rgb(79, 94, 87)" }}>
          {"Feline medicine · DVM, Bangladesh Agricultural University"}
        </p>
        {" "}
        <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", borderRadius: "16px", background: "rgb(232, 236, 228)", padding: "9px 0px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ margin: "0px", fontSize: "15px", fontWeight: "600" }}>
              {"11 yrs"}
            </p>
            <p className="m" style={{ margin: "2px 0px 0px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Practice"}
            </p>
          </div>
          {" "}
          <div style={{ textAlign: "center", borderLeft: "1px solid rgb(201, 210, 197)" }}>
            <p style={{ margin: "0px", fontSize: "15px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "3px" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#10261F" aria-hidden="true">
                <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
              </svg>
              {"4.9"}
            </p>
            <p className="m" style={{ margin: "2px 0px 0px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Rating"}
            </p>
          </div>
          {" "}
          <div style={{ textAlign: "center", borderLeft: "1px solid rgb(201, 210, 197)" }}>
            <p style={{ margin: "0px", fontSize: "15px", fontWeight: "600" }}>
              {"312"}
            </p>
            <p className="m" style={{ margin: "2px 0px 0px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Reviews"}
            </p>
          </div>
          {" "}
          <div style={{ textAlign: "center", borderLeft: "1px solid rgb(201, 210, 197)" }}>
            <p style={{ margin: "0px", fontSize: "15px", fontWeight: "600" }}>
              {"BN · EN"}
            </p>
            <p className="m" style={{ margin: "2px 0px 0px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Speaks"}
            </p>
          </div>
        </div>
        {" "}
        <div role="radiogroup" aria-label="Consult type" style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "8px" }}>
          <button type="button" role="radio" aria-checked="false" style={{ height: "56px", borderRadius: "18px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", padding: "0px 14px", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "center", transition: "background 0.2s" }}>
            <span style={{ fontSize: "14.5px", fontWeight: "600" }}>
              {"Video"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
              {"৳600 · Included"}
            </span>
          </button>
          {" "}
          <button type="button" role="radio" aria-checked="true" style={{ height: "56px", borderRadius: "18px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", padding: "0px 14px", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "center", transition: "background 0.2s" }}>
            <span style={{ fontSize: "14.5px", fontWeight: "600" }}>
              {"Clinic visit"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "11px", color: "rgb(169, 189, 179)" }}>
              {"৳1,000 · Dhanmondi"}
            </span>
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"December 2026"}
          </span>
          {" "}
          <span style={{ fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"Closed Fridays"}
          </span>
        </div>
        {" "}
        <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(7, minmax(0px, 1fr))", gap: "5px" }}>
          <button type="button" aria-pressed="false" aria-label="Thu 4 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(232, 236, 228)", color: "rgb(16, 38, 31)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"Thu"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"4"}
            </span>
          </button>
          <button type="button" disabled aria-pressed="false" aria-label="Fri 5 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(255, 255, 255)", color: "rgb(140, 154, 147)", boxShadow: "rgb(227, 232, 223) 0px 0px 0px 1px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(140, 154, 147)" }}>
              {"Fri"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "line-through" }}>
              {"5"}
            </span>
          </button>
          <button type="button" aria-pressed="true" aria-label="Sat 6 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(169, 189, 179)" }}>
              {"Sat"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"6"}
            </span>
          </button>
          <button type="button" aria-pressed="false" aria-label="Sun 7 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(232, 236, 228)", color: "rgb(16, 38, 31)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"Sun"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"7"}
            </span>
          </button>
          <button type="button" aria-pressed="false" aria-label="Mon 8 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(232, 236, 228)", color: "rgb(16, 38, 31)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"Mon"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"8"}
            </span>
          </button>
          <button type="button" aria-pressed="false" aria-label="Tue 9 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(232, 236, 228)", color: "rgb(16, 38, 31)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"Tue"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"9"}
            </span>
          </button>
          <button type="button" aria-pressed="false" aria-label="Wed 10 December" style={{ height: "60px", borderRadius: "16px", background: "rgb(232, 236, 228)", color: "rgb(16, 38, 31)", boxShadow: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", transition: "background 0.2s" }}>
            <span className="m" style={{ fontSize: "10.5px", color: "rgb(79, 94, 87)" }}>
              {"Wed"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "19px", fontWeight: "700", textDecoration: "none" }}>
              {"10"}
            </span>
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0px, 1fr))", gap: "6px" }}>
          <button type="button" aria-pressed="false" className="m" style={{ height: "40px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", transition: "background 0.2s" }}>
            {"10:00"}
          </button>
          <button type="button" aria-pressed="true" className="m" style={{ height: "40px", borderRadius: "20px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", boxShadow: "none", fontSize: "13px", fontWeight: "500", transition: "background 0.2s" }}>
            {"10:30"}
          </button>
          <button type="button" aria-pressed="false" className="m" style={{ height: "40px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", transition: "background 0.2s" }}>
            {"11:30"}
          </button>
          <button type="button" aria-pressed="false" className="m" style={{ height: "40px", borderRadius: "20px", background: "rgb(255, 255, 255)", color: "rgb(16, 38, 31)", boxShadow: "rgb(201, 210, 197) 0px 0px 0px 1px inset", fontSize: "13px", fontWeight: "500", transition: "background 0.2s" }}>
            {"16:00"}
          </button>
        </div>
        {" "}
        <div style={{ marginTop: "12px", minHeight: "52px", borderRadius: "16px", background: "rgb(232, 236, 228)", padding: "8px 8px 8px 14px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
            <span className="m" style={{ display: "block", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
              {"Reason"}
            </span>
            {" "}
            <span style={{ display: "block", marginTop: "2px", fontSize: "14.5px", fontWeight: "600" }}>
              {"Rabies booster + check-up"}
            </span>
          </span>
          {" "}
          <span style={{ height: "26px", padding: "0px 9px", borderRadius: "13px", background: "rgb(195, 180, 244)", fontSize: "11.5px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10261F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21v-9" />
              <path d="M12 12c0-4.4 3.1-7.5 7.5-7.5 0 4.4-3.1 7.5-7.5 7.5z" />
              <path d="M12 14.5c0-3.5-2.6-6-6-6 0 3.5 2.5 6 6 6z" />
            </svg>
            {"Suggested by Sense"}
          </span>
          {" "}
          <button type="button" aria-label="Edit reason" style={{ width: "36px", height: "36px", flex: "0 0 auto", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 20h4L19 9l-4-4L4 16z" />
            </svg>
          </button>
        </div>
      </section>
      {" "}
      <div style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "110px", background: "rgb(255, 255, 255)", boxShadow: "rgb(227, 232, 223) 0px -1px 0px", boxSizing: "border-box", padding: "12px 20px 0px" }}>
        <p style={{ margin: "0px", textAlign: "center", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
          {"Clinic visit ৳1,000 + rabies vaccine ৳500 · pay at the clinic"}
        </p>
        {" "}
        <a href="#Booked" data-to="Booked" style={{ marginTop: "8px", height: "54px", borderRadius: "27px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15.5px", fontWeight: "600" }}>
          {"Book Sat 6 Dec · 10:30 · ৳1,500"}
        </a>
      </div>
    </div>
  );
}
