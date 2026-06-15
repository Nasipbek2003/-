import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#07090f",
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(54,168,255,0.35) 0%, rgba(54,168,255,0) 45%), radial-gradient(circle at 80% 70%, rgba(106,92,255,0.3) 0%, rgba(106,92,255,0) 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "linear-gradient(135deg, #36a8ff 0%, #6a5cff 100%)",
            color: "white",
            fontSize: 64,
            fontWeight: 700,
            marginBottom: 36,
          }}
        >
          Ц
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 700,
            color: "#f3f5f7",
            letterSpacing: -2,
          }}
        >
          Цех
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 32,
            color: "#8b94a7",
            textAlign: "center",
            maxWidth: 820,
          }}
        >
          Система управления швейным производством в Telegram
        </div>
      </div>
    ),
    { ...size }
  );
}
