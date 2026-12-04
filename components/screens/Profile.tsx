/* eslint-disable @next/next/no-img-element -- fixed-size app mockup images */
// Pawly app screen "Profile", adapted from the Tend prototype design. Edit freely.

export default function ProfileScreen() {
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
          {"Account"}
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
      <div style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "16px", padding: "0px 4px" }}>
        <img alt="Nusrat Jahan" src="/photos/owner-nusrat.jpg" style={{ width: "74px", height: "74px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block", flex: "0 0 auto", boxShadow: "rgb(232, 236, 228) 0px 0px 0px 3px, rgb(16, 38, 31) 0px 0px 0px 4.5px" }} />
        {" "}
        <div style={{ minWidth: "0px" }}>
          <h1 className="d" style={{ margin: "0px", fontSize: "30px", lineHeight: "1", fontWeight: "750", letterSpacing: "-0.04em" }}>
            {"Nusrat Jahan"}
          </h1>
          {" "}
          <p style={{ margin: "5px 0px 0px", fontSize: "13.5px", color: "rgb(79, 94, 87)" }}>
            {"Dhanmondi, Dhaka"}
          </p>
          {" "}
          <p className="m" style={{ margin: "3px 0px 0px", fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"Member since Mar 2025"}
          </p>
        </div>
      </div>
      {" "}
      <a href="#Membership" data-to="Membership" style={{ marginTop: "16px", display: "block", background: "rgb(16, 38, 31)", color: "rgb(241, 244, 238)", borderRadius: "24px", padding: "16px" }}>
        <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="m" style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgb(243, 179, 61)" }}>
            {"Pawly Plus · Yearly"}
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A9BDB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
        {" "}
        <span style={{ display: "block", marginTop: "6px", fontSize: "17px", fontWeight: "600" }}>
          {"1 of 2 live consults left this month"}
        </span>
        {" "}
        <span aria-hidden="true" style={{ display: "flex", gap: "4px", marginTop: "10px" }}>
          <span style={{ flex: "1 1 0%", height: "6px", borderRadius: "3px", background: "rgb(243, 179, 61)" }} />
          <span style={{ flex: "1 1 0%", height: "6px", borderRadius: "3px", background: "rgb(46, 74, 63)" }} />
        </span>
        {" "}
        <span className="m" style={{ display: "flex", justifyContent: "space-between", marginTop: "10px", fontSize: "11px", color: "rgb(169, 189, 179)" }}>
          <span>
            {"10% off shop · 4 pets"}
          </span>
          <span>
            {"Renews 14 Mar 2027"}
          </span>
        </span>
      </a>
      {" "}
      <a href="#MyPets" data-to="MyPets" style={{ marginTop: "10px", height: "62px", background: "rgb(255, 255, 255)", borderRadius: "20px", display: "flex", alignItems: "center", gap: "12px", padding: "0px 14px" }}>
        <span style={{ display: "flex", flex: "0 0 auto" }}>
          <img alt="Mishti" src="/photos/pet-mishti.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 35%", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="Lalu" src="/photos/pet-lalu.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="Tia" src="/photos/pet-tia.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 40%", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Your pets"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"Mishti, Lalu, Tia"}
          </span>
        </span>
        {" "}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </a>
      {" "}
      <div style={{ marginTop: "10px", height: "62px", background: "rgb(255, 255, 255)", borderRadius: "20px", display: "flex", alignItems: "center", gap: "12px", padding: "0px 10px 0px 14px" }}>
        <span style={{ display: "flex", flex: "0 0 auto" }}>
          <img alt="Nusrat" src="/photos/owner-nusrat.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 25%", display: "block", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
          {" "}
          <img alt="Arif" src="/photos/member-arif.jpg" style={{ width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%", display: "block", marginLeft: "-10px", boxShadow: "rgb(255, 255, 255) 0px 0px 0px 2px" }} />
        </span>
        {" "}
        <span style={{ flex: "1 1 0%", minWidth: "0px" }}>
          <span style={{ display: "block", fontSize: "15px", fontWeight: "600" }}>
            {"Household"}
          </span>
          <span style={{ display: "block", fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"You (owner) · Arif Hasan (logs & books)"}
          </span>
        </span>
        {" "}
        <button type="button" style={{ height: "36px", padding: "0px 13px", borderRadius: "18px", boxShadow: "rgb(16, 38, 31) 0px 0px 0px 1.5px inset", fontSize: "13px", fontWeight: "600", flex: "0 0 auto" }}>
          {"Invite"}
        </button>
      </div>
      {" "}
      <nav aria-label="Settings" style={{ marginTop: "12px", background: "rgb(255, 255, 255)", borderRadius: "20px", padding: "0px 14px" }}>
        <a href="#NotificationSettings" data-to="NotificationSettings" style={{ height: "48px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" />
            <path d="M10 20.5a2 2 0 0 0 4 0" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Notifications"}
          </span>
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"Quiet 23–07"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </a>
        {" "}
        <a href="#Checkout" data-to="Checkout" style={{ height: "48px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8V7a2 2 0 0 1 2-2h11v3" />
            <rect x="4" y="8" width="16" height="11" rx="2.5" />
            <circle cx="16" cy="13.5" r="1.3" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Payment methods"}
          </span>
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"bKash · Visa 4421"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </a>
        {" "}
        <a href="#Checkout" data-to="Checkout" style={{ height: "48px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
            <circle cx="12" cy="10" r="2.3" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Addresses"}
          </span>
          <span className="m" style={{ fontSize: "11px", color: "rgb(79, 94, 87)" }}>
            {"Dhanmondi"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </a>
        {" "}
        <button type="button" style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px", textAlign: "left" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Language"}
          </span>
          <span style={{ fontSize: "12.5px", color: "rgb(79, 94, 87)" }}>
            {"English · বাংলা"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        {" "}
        <button type="button" style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "rgb(227, 232, 223) 0px 1px 0px", textAlign: "left" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Privacy & data sharing"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        {" "}
        <button type="button" style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 17h.01" />
          </svg>
          {" "}
          <span style={{ flex: "1 1 0%", fontSize: "14.5px", fontWeight: "500" }}>
            {"Help & support"}
          </span>
          {" "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F5E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
      {" "}
      <button type="button" style={{ display: "block", margin: "10px auto 0px", height: "40px", padding: "0px 16px", fontSize: "14px", fontWeight: "600", color: "rgb(79, 94, 87)" }}>
        {"Sign out"}
      </button>
    </div>
  );
}
