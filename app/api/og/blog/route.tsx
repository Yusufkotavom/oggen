import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "Blog Post";
  const author = searchParams.get("author") ?? "";
  const date = searchParams.get("date") ?? "";
  const category = searchParams.get("category") ?? "";
  const readTime = searchParams.get("readTime") ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          backgroundColor: "#0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top: Category badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {category && (
            <span
              style={{
                fontSize: "18px",
                color: "#0ea5e9",
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontWeight: 700,
              }}
            >
              {category}
            </span>
          )}
          {readTime && (
            <span style={{ fontSize: "18px", color: "#666666" }}>
              · {readTime}
            </span>
          )}
        </div>

        {/* Center: Title */}
        <h1
          style={{
            fontSize: title.length > 50 ? "44px" : "56px",
            fontWeight: 700,
            color: "#ededed",
            lineHeight: 1.3,
            margin: 0,
            maxHeight: "300px",
            overflow: "hidden",
          }}
        >
          {title}
        </h1>

        {/* Bottom: Author + Date */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                backgroundColor: "#0ea5e9",
              }}
            />
            <span style={{ fontSize: "22px", color: "#cccccc" }}>
              {author || "Author"}
            </span>
          </div>
          {date && (
            <span style={{ fontSize: "20px", color: "#666666" }}>{date}</span>
          )}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
