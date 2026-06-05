import { NextRequest } from "next/server";
import { renderOgImage } from "@/lib/og";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  return renderOgImage(req, "sanity-clean");
}
