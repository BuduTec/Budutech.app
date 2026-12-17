import { ImageResponse } from "next/og";

export const alt = "BuduTech Services Limited — Build Your Business Properly";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0f172a",
          color: "#ffffff",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 4, color: "#e8a2c5", fontWeight: 700 }}>
          BUDUTECH SERVICES LIMITED
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, marginTop: 28 }}>
          Build Your Business Properly
        </div>
        <div style={{ fontSize: 34, lineHeight: 1.4, marginTop: 28, color: "#cbd5e1" }}>
          Business registration, compliance and technology for Nigerian founders.
        </div>
        <div style={{ fontSize: 30, marginTop: 44, color: "#e8a2c5", fontWeight: 700 }}>
          budutech.app
        </div>
      </div>
    ),
    size
  );
}
