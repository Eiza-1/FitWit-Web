import { ImageResponse } from "next/og";
import { MARK_PATH, WORD_PATH } from "@/components/ui/logo";

export const alt = "FITWIT. Train smarter. Live stronger. Coming to iOS and Android.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#080808",
        color: "#ffffff",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <svg width="188" height="126" viewBox="150 243 986 661" fill="#ffffff">
          <path d={MARK_PATH} />
        </svg>
        <svg
          width="273"
          height="48"
          viewBox="267 976 738 130"
          fill="#ffffff"
          style={{ marginLeft: 40 }}
        >
          <path d={WORD_PATH} />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 92, lineHeight: 1 }}>Train smarter.</div>
        <div style={{ fontSize: 92, lineHeight: 1.1 }}>Live stronger.</div>
        <div style={{ fontSize: 32, color: "#b3b3b3", marginTop: 28 }}>
          Coming to iOS and Android
        </div>
      </div>
    </div>,
    size,
  );
}
