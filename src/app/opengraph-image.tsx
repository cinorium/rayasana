import { ImageResponse } from "next/og";

export const alt = "Rayasana: estimate calculators for business websites";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F8F1E4", color: "#143C43" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "80px 80px 0" }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Rayasana</div>
          <div style={{ marginTop: 40, fontSize: 68, lineHeight: 1.15, maxWidth: 940 }}>
            Estimate tools that bring you qualified leads.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 50, background: "#B9C9B4" }} />
          <div style={{ height: 50, background: "#6F9C93" }} />
          <div style={{ height: 50, background: "#1F5358" }} />
        </div>
      </div>
    ),
    size
  );
}
