import { ImageResponse } from "next/og";

export const alt = "Pawly: gentle care for every pet, from paws to fins";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared social card for every page. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(160deg, #ffffff 0%, #eef5f2 100%)",
          color: "#0e1a18",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#0f766e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Pawly</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>
            Gentle care for every pet, from paws to fins.
          </div>
          <div style={{ fontSize: 30, color: "#56645f", maxWidth: 900 }}>
            Daily routines, smart reminders, health records and trusted vets in one calm app.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#0f766e" }}>
          {["Dogs", "Cats", "Birds", "Rabbits", "Fish", "Turtles"].map((s) => (
            <div key={s} style={{ padding: "10px 22px", borderRadius: 999, border: "2px solid rgba(15,118,110,.25)" }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
