import { ImageResponse } from "next/og";

export const alt = "Gappalicious — Desi Crunch, Chocolaty Punch!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "#FFF9F5",
          color: "#3E2415",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: 26, letterSpacing: 7, color: "#8A672F", fontWeight: 700 }}>
            PAKISTAN&apos;S PLAYFUL NEW DESSERT
          </div>
          <div style={{ marginTop: 28, fontSize: 86, fontWeight: 700, lineHeight: 1 }}>
            Gappalicious
          </div>
          <div style={{ marginTop: 22, fontSize: 38, color: "#8A672F" }}>
            Desi Crunch, Chocolaty Punch!
          </div>
          <div style={{ marginTop: 18, fontSize: 24, color: "#2B2B2B" }}>
            Chocolate-filled gol gappa with premium dry fruits.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 280,
            height: 280,
            alignItems: "center",
            justifyContent: "center",
            border: "12px solid #E3CDBA",
            borderRadius: 999,
            background: "#F5E5D2",
            fontSize: 150,
          }}
        >
          🍫
        </div>
      </div>
    ),
    { ...size },
  );
}
