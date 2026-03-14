import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "Hello World";
  const subtitle = searchParams.get("subtitle") ?? "";
  const theme = searchParams.get("theme") ?? "dark";

  const isDark = theme === "dark";
  const bg = isDark ? "#0a0a0a" : "#ffffff";
  const fg = isDark ? "#ededed" : "#171717";
  const muted = isDark ? "#888888" : "#666666";
  const accent = isDark ? "#0ea5e9" : "#2563eb";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          backgroundColor: bg,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: accent,
              marginRight: "16px",
            }}
          />
          <span style={{ fontSize: "24px", color: muted }}>
            {searchParams.get("site") ?? "My Site"}
          </span>
        </div>

        <h1
          style={{
            fontSize: title.length > 40 ? "48px" : "64px",
            fontWeight: 700,
            color: fg,
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            style={{
              fontSize: "28px",
              color: muted,
              marginTop: "20px",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </p>
        )}

        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "80px",
            right: "80px",
            height: "4px",
            backgroundColor: accent,
            borderRadius: "2px",
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
