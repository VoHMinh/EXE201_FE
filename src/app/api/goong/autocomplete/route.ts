import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const input = request.nextUrl.searchParams.get("input")?.trim();
  const sessionToken = request.nextUrl.searchParams.get("sessionToken")?.trim();
  const apiKey = process.env.GOONG_REST_API_KEY;
  if (!apiKey) return NextResponse.json({ predictions: [], message: "Missing GOONG_REST_API_KEY" }, { status: 200 });
  if (!input) return NextResponse.json({ predictions: [] }, { status: 200 });

  const url = new URL("https://rsapi.goong.io/Place/AutoComplete");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("input", input);
  url.searchParams.set("more_compound", "true");
  if (sessionToken) url.searchParams.set("sessiontoken", sessionToken);
  const response = await fetch(url, { cache: "no-store" });
  const payload = await response.json();
  return NextResponse.json(payload, { status: response.status });
}
