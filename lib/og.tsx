import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";
import { getTemplateById } from "@/lib/templates";

const cacheHeaders = {
  headers: {
    "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
  },
};

function readParams(req: NextRequest, templateId: string) {
  const template = getTemplateById(templateId);
  const params: Record<string, string> = {};

  for (const field of template?.fields ?? []) {
    const value = req.nextUrl.searchParams.get(field.key) ?? template?.defaults[field.key] ?? "";
    params[field.key] = value.slice(0, field.type === "textarea" ? 240 : 120);
  }

  return params;
}

function shell(children: React.ReactNode, background: string) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background,
        fontFamily: "sans-serif",
      }}
    >
      {children}
    </div>
  );
}

export function renderOgImage(req: NextRequest, templateId: string) {
  const params = readParams(req, templateId);

  if (templateId === "blog") {
    const accent = params.accent || "#0ea5e9";

    return new ImageResponse(
      shell(
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 80px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "18px", color: accent, textTransform: "uppercase", letterSpacing: "2px", fontWeight: 700 }}>{params.category}</span>
            <span style={{ fontSize: "18px", color: "#666666" }}>· {params.readTime}</span>
          </div>
          <h1 style={{ fontSize: params.title.length > 50 ? "44px" : "56px", fontWeight: 800, color: "#ededed", lineHeight: 1.2, margin: 0 }}>{params.title}</h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "20px", backgroundColor: accent }} />
              <span style={{ fontSize: "22px", color: "#cccccc" }}>{params.author}</span>
            </div>
            <span style={{ fontSize: "20px", color: "#666666" }}>{params.date}</span>
          </div>
        </div>,
        "#0a0a0a"
      ),
      { width: 1200, height: 630, ...cacheHeaders }
    );
  }

  if (templateId === "social") {
    const gradients: Record<string, string> = {
      blue: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      green: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
      orange: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      dark: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    };

    return new ImageResponse(
      shell(
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 80px" }}>
          <span style={{ fontSize: "80px", marginBottom: "24px" }}>{params.emoji}</span>
          <h1 style={{ fontSize: params.title.length > 30 ? "52px" : "72px", fontWeight: 900, color: "#ffffff", lineHeight: 1.1, margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{params.title}</h1>
          <p style={{ fontSize: "28px", color: "rgba(255,255,255,0.85)", marginTop: "16px", maxWidth: "800px", lineHeight: 1.4 }}>{params.description}</p>
        </div>,
        gradients[params.gradient] ?? gradients.blue
      ),
      { width: 1200, height: 630, ...cacheHeaders }
    );
  }

  if (templateId === "sanity-clean") {
    const image = params.image || "https://cdn.sanity.io/images/b017f7tl/production/adbb1e64ffa7b2b719d8c705aff151901082526e-1024x1024.jpg?w=960&fm=webp&q=75&fit=crop";
    const titleSize = params.title.length > 64 ? "42px" : params.title.length > 54 ? "46px" : params.title.length > 44 ? "50px" : "56px";

    return new ImageResponse(
      shell(
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#eef3f7", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "radial-gradient(circle at 10% 10%, rgba(99,102,241,0.16), transparent 45%), radial-gradient(circle at 88% 70%, rgba(14,165,233,0.18), transparent 40%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.08) 1px, transparent 1px)", backgroundSize: "32px 32px", opacity: 0.9 }} />
          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", width: "1080px", height: "540px", position: "relative", borderRadius: "24px", overflow: "hidden", boxShadow: "0 20px 60px rgba(15,23,42,0.18)", border: "1px solid rgba(148,163,184,0.28)", background: "linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(248,250,255,0.98) 58%, rgba(239,246,255,0.98) 100%)" }}>
            <div style={{ width: "56%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "50px", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(rgba(15,23,42,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.07) 1px, transparent 1px)", backgroundSize: "28px 28px", opacity: 0.7 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", minHeight: 0, overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", fontSize: "28px", fontWeight: 900 }}>K</div>
                  <div style={{ display: "flex", fontSize: "36px", color: "#0f172a", fontWeight: 900, letterSpacing: "-0.03em" }}>{params.brand}</div>
                </div>
                <div style={{ display: "flex", width: "fit-content", padding: "8px 14px", borderRadius: "999px", background: "#dbeafe", color: "#1d4ed8", fontSize: "18px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em" }}>{params.badge}</div>
                <div style={{ display: "flex", fontSize: titleSize, fontWeight: 900, color: "#0f172a", lineHeight: 1.05, letterSpacing: "-0.035em", maxHeight: "250px", overflow: "hidden" }}>{params.title}</div>
                <div style={{ display: "flex", fontSize: "20px", color: "#475569", lineHeight: 1.45, maxWidth: "92%", maxHeight: "92px", overflow: "hidden" }}>{params.description}</div>
              </div>
              <div style={{ display: "flex", fontSize: "19px", color: "#ffffff", backgroundColor: "#000000", padding: "10px 16px", fontWeight: 800, alignSelf: "flex-start", letterSpacing: "-0.01em", position: "relative", marginTop: "12px" }}>{params.cta}</div>
            </div>
            <div style={{ width: "44%", display: "flex", alignItems: "center", justifyContent: "center", padding: "28px", background: "linear-gradient(130deg, rgba(15,23,42,0.96), rgba(30,41,59,0.9) 50%, rgba(37,99,235,0.72))" }}>
              <div style={{ display: "flex", width: "420px", height: "420px", borderRadius: "18px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.3)", boxShadow: "0 14px 36px rgba(2,6,23,0.46)", position: "relative" }}>
                <img src={image} alt="" width="520" height="520" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(180deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.32) 100%)" }} />
              </div>
            </div>
          </div>
        </div>,
        "#eef3f7"
      ),
      { width: 1200, height: 630, ...cacheHeaders }
    );
  }

  if (templateId === "product") {
    const isDark = params.theme !== "light";
    const bg = isDark ? "#030712" : "#f8fafc";
    const fg = isDark ? "#f8fafc" : "#111827";
    const muted = isDark ? "#cbd5e1" : "#475569";

    return new ImageResponse(
      shell(
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "72px 88px" }}>
          <div style={{ position: "absolute", right: "-120px", top: "-120px", width: "420px", height: "420px", borderRadius: "999px", background: "#2563eb", opacity: 0.35 }} />
          <span style={{ width: "fit-content", padding: "12px 20px", borderRadius: "999px", background: "#2563eb", color: "#ffffff", fontSize: "22px", fontWeight: 700 }}>{params.badge}</span>
          <h1 style={{ maxWidth: "820px", margin: "28px 0 0", fontSize: params.title.length > 32 ? "54px" : "72px", lineHeight: 1.05, color: fg, fontWeight: 900 }}>{params.title}</h1>
          <p style={{ maxWidth: "760px", margin: "24px 0 0", fontSize: "30px", lineHeight: 1.35, color: muted }}>{params.description}</p>
          <div style={{ marginTop: "42px", display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ padding: "16px 26px", borderRadius: "16px", background: "#ffffff", color: "#111827", fontSize: "24px", fontWeight: 800 }}>{params.cta}</div>
            <span style={{ color: muted, fontSize: "22px" }}>1200×630 OG Image</span>
          </div>
        </div>,
        bg
      ),
      { width: 1200, height: 630, ...cacheHeaders }
    );
  }

  const isDark = params.theme !== "light";
  const bg = isDark ? "#0a0a0a" : "#ffffff";
  const fg = isDark ? "#ededed" : "#171717";
  const muted = isDark ? "#888888" : "#666666";
  const accent = params.accent || (isDark ? "#0ea5e9" : "#2563eb");

  return new ImageResponse(
    shell(
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: "24px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: accent, marginRight: "16px" }} />
          <span style={{ fontSize: "24px", color: muted }}>{params.site}</span>
        </div>
        <h1 style={{ fontSize: params.title.length > 40 ? "48px" : "64px", fontWeight: 800, color: fg, lineHeight: 1.2, margin: 0 }}>{params.title}</h1>
        <p style={{ fontSize: "28px", color: muted, marginTop: "20px", lineHeight: 1.4 }}>{params.subtitle}</p>
        <div style={{ position: "absolute", bottom: "60px", left: "80px", right: "80px", height: "4px", backgroundColor: accent, borderRadius: "2px" }} />
      </div>,
      bg
    ),
    { width: 1200, height: 630, ...cacheHeaders }
  );
}
