import { ImageResponse } from "next/og";

export const alt = "Seven Byte — AI・業務自動化・システム開発";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#080B12",
          color: "#F8FAFC",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,.28) 0%, rgba(8,11,18,0) 65%)",
            height: 720,
            position: "absolute",
            right: -120,
            top: -80,
            width: 720,
          }}
        />
        <div
          style={{
            border: "1px solid rgba(34,211,238,.28)",
            borderRadius: "50%",
            height: 360,
            position: "absolute",
            right: 100,
            top: 135,
            width: 360,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", width: 1020 }}>
          <div style={{ color: "#22D3EE", fontSize: 22, letterSpacing: 8 }}>
            SEVEN BYTE
          </div>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -2, marginTop: 30 }}>
            BUSINESS, NEXT STAGE.
          </div>
          <div style={{ color: "#94A3B8", fontSize: 26, letterSpacing: 4, marginTop: 28 }}>
            AI · AUTOMATION · SYSTEM DEVELOPMENT
          </div>
        </div>
      </div>
    ),
    size,
  );
}
