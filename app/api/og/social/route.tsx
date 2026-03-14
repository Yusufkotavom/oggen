import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "My App";
  const description = searchParams.get("description") ?? "";
  const emoji = searchParams.get("emoji") ?? "";
  const gradient = searchParams.get("gradient") ?? "blue";

  const gradients: Record<string, string> = {
    blue: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    green: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    orange: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    dark: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  };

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
          background: gradients[gradient] ?? gradients.blue,
          fontFamily: "sans-serif",
          textAlign: "center",
          padding: "60px 80px",
        }}
      >
        {emoji && (
          <span style={{ fontSize: "80px", marginBottom: "24px" }}>
            {emoji}
          </span>
        )}

        <h1
          style={{
            fontSize: title.length > 30 ? "52px" : "72px",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.2,
            margin: 0,
            textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </h1>

        {description && (
          <p
            style={{
              fontSize: "28px",
              color: "rgba(255,255,255,0.85)",
              marginTop: "16px",
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            {description}
          </p>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
