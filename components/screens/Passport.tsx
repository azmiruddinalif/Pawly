/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Passport", adapted from the Tend prototype design. Edit freely.

export default function PassportScreen() {
  return (
    <div className="tscr" style={{ position: "relative", width: "390px", height: "844px", overflow: "hidden", background: "rgb(232, 236, 228)", boxSizing: "border-box", padding: "56px 16px 0px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a aria-label="Back to Today" href="#Today" data-to="Today" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        {" "}
        <span className="m" style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {"Passport"}
        </span>
        {" "}
        <button type="button" aria-label="Edit profile" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16z" />
            <path d="M13.5 6.5l4 4" />
          </svg>
        </button>
      </div>
      {" "}
      <section style={{ marginTop: "14px", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", borderRadius: "28px", padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <img alt="Mishti, a grey British Shorthair with copper eyes" src="/photos/pet-mishti.jpg" style={{ width: "80px", height: "80px", flex: "0 0 auto", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", boxShadow: "rgb(29, 59, 48) 0px 0px 0px 3px, rgb(243, 179, 61) 0px 0px 0px 4.5px" }} />
          {" "}
          <div style={{ minWidth: "0px" }}>
            <p className="m" style={{ margin: "0px", fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
              {"Pawly passport · Feline"}
            </p>
            {" "}
            <h1 className="d" style={{ margin: "2px 0px 0px", fontSize: "42px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
              {"Mishti"}
            </h1>
            {" "}
            <p style={{ margin: "4px 0px 0px", fontSize: "13.5px", color: "rgb(169, 189, 179)" }}>
              {"British Shorthair · Female · Spayed"}
            </p>
          </div>
        </div>
        {" "}
        <dl style={{ margin: "18px 0px 0px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "12px" }}>
          <div>
            <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
              {"Born"}
            </dt>
            <dd style={{ margin: "3px 0px 0px", fontSize: "15px", fontWeight: "500" }}>
              {"12 Mar 2023"}
            </dd>
          </div>
          <div>
            <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
              {"Age"}
            </dt>
            <dd style={{ margin: "3px 0px 0px", fontSize: "15px", fontWeight: "500" }}>
              {"3 yrs 8 mo"}
            </dd>
          </div>
          <div>
            <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
              {"Microchip"}
            </dt>
            <dd className="m" style={{ margin: "3px 0px 0px", fontSize: "13.5px" }}>
              {"985 112 004 337 219"}
            </dd>
          </div>
          <div>
            <dt className="m" style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(169, 189, 179)" }}>
              {"Guardian"}
            </dt>
            <dd style={{ margin: "3px 0px 0px", fontSize: "15px", fontWeight: "500" }}>
              {"Nusrat Jahan"}
            </dd>
          </div>
        </dl>
        {" "}
        <div className="m" aria-hidden="true" style={{ marginTop: "16px", background: "rgb(29, 59, 48)", borderRadius: "12px", padding: "9px 12px", fontSize: "10px", lineHeight: "1.6", letterSpacing: "0.09em", color: "rgb(169, 189, 179)", whiteSpace: "nowrap", overflow: "hidden" }}>
          {"P<TNDMISHTI<<BRITISH<SHORTHAIR<<<<<"}
          <br />
          {"985112004337219<F<230312<FEL<<<<<04"}
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", padding: "14px 0px" }}>
        <div style={{ padding: "0px 14px" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Weight"}
          </p>
          {" "}
          <p className="d" style={{ margin: "4px 0px 0px", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"4.6"}
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              {" kg"}
            </span>
          </p>
          {" "}
          <p style={{ margin: "1px 0px 0px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"+0.2 since Aug"}
          </p>
        </div>
        {" "}
        <div style={{ padding: "0px 14px", borderLeft: "1px solid rgb(227, 232, 223)" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Body"}
          </p>
          {" "}
          <p className="d" style={{ margin: "4px 0px 0px", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"5"}
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              {" / 9"}
            </span>
          </p>
          {" "}
          <p style={{ margin: "1px 0px 0px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"Ideal"}
          </p>
        </div>
        {" "}
        <div style={{ padding: "0px 14px", borderLeft: "1px solid rgb(227, 232, 223)" }}>
          <p className="m" style={{ margin: "0px", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Coat"}
          </p>
          {" "}
          <p className="d" style={{ margin: "4px 0px 0px", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.03em" }}>
            {"Blue"}
          </p>
          {" "}
          <p style={{ margin: "1px 0px 0px", fontSize: "12px", color: "rgb(79, 94, 87)" }}>
            {"Short, dense"}
          </p>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "18px", display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: "0px 4px" }}>
        <h2 style={{ margin: "0px", fontSize: "17px", fontWeight: "600" }}>
          {"Health stamps"}
        </h2>
        {" "}
        <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
          {"4 of 5 current"}
        </span>
      </div>
      {" "}
      <div style={{ marginTop: "10px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "18px 14px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <div style={{ width: "98px", height: "98px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 6px inset, rgb(16, 38, 31) 0px 0px 0px 7.5px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(-8deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "8px", letterSpacing: "0.14em" }}>
              {"VACCINATED"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"FVRCP"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "9px" }}>
              {"03 JAN 26"}
            </span>
          </div>
          {" "}
          <div style={{ width: "98px", height: "98px", borderRadius: "50%", boxShadow: "rgb(194, 68, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 6px inset, rgb(194, 68, 31) 0px 0px 0px 7.5px inset", color: "rgb(194, 68, 31)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(5deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "8px", letterSpacing: "0.14em" }}>
              {"DUE IN 9 DAYS"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"RABIES"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "9px" }}>
              {"07 DEC 26"}
            </span>
          </div>
          {" "}
          <div style={{ width: "98px", height: "98px", borderRadius: "50%", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 2px inset, rgb(255, 255, 255) 0px 0px 0px 6px inset, rgb(16, 38, 31) 0px 0px 0px 7.5px inset", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(-3deg)", textAlign: "center" }}>
            <span className="m" style={{ fontSize: "8px", letterSpacing: "0.14em" }}>
              {"VACCINATED"}
            </span>
            {" "}
            <span className="d" style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.15" }}>
              {"FeLV"}
            </span>
            {" "}
            <span className="m" style={{ fontSize: "9px" }}>
              {"14 FEB 26"}
            </span>
          </div>
        </div>
        {" "}
        <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px dashed rgb(201, 210, 197)", display: "flex", justifyContent: "space-between", fontSize: "13px", color: "rgb(79, 94, 87)" }}>
          <span>
            <span style={{ color: "rgb(16, 38, 31)", fontWeight: "600" }}>
              {"Deworm"}
            </span>
            {" · 02 Nov"}
          </span>
          {" "}
          <span>
            <span style={{ color: "rgb(16, 38, 31)", fontWeight: "600" }}>
              {"Flea & tick"}
            </span>
            {" · 15 Nov"}
          </span>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "22px", padding: "0px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "52px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Diet"}
          </span>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            {"Wet AM · dry PM · 40 g"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "52px", borderBottom: "1px solid rgb(227, 232, 223)" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Allergy"}
          </span>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgb(194, 68, 31)" }} />
            {"Chicken protein"}
          </span>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(79, 94, 87)" }}>
            {"Vet"}
          </span>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "500", display: "flex", alignItems: "center", gap: "8px" }}>
            <img alt="" src="/photos/vet-farhana.jpg" style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 15%", display: "block" }} />
            {"Dr. Farhana Rahman"}
          </span>
        </div>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", height: "130px", background: "linear-gradient(rgba(232, 236, 228, 0), rgb(232, 236, 228) 45%)" }} />
      {" "}
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px", display: "flex", gap: "10px" }}>
        <a href="#Vets" data-to="Vets" style={{ flex: "1 1 0%", height: "56px", borderRadius: "28px", background: "rgb(16, 38, 31)", color: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: "600", fontSize: "16px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12M7 8l5-5 5 5" />
            <path d="M5 13v7h14v-7" />
          </svg>
          {"Share with a vet"}
        </a>
        {" "}
        <button type="button" aria-label="Show passport QR code" style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgb(243, 179, 61)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <path d="M14 14h2.5v2.5H14zM18 18h2v2h-2zM14 19.5h1M19.5 14v1.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
