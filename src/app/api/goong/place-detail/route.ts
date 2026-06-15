import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const placeId = request.nextUrl.searchParams.get("placeId")?.trim();
  const sessionToken = request.nextUrl.searchParams.get("sessionToken")?.trim();
  const apiKey = process.env.GOONG_REST_API_KEY;
  if (!apiKey) return NextResponse.json({ result: null, message: "Missing GOONG_REST_API_KEY" }, { status: 200 });
  if (!placeId) return NextResponse.json({ result: null }, { status: 200 });

  const url = new URL("https://rsapi.goong.io/Place/Detail");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("place_id", placeId);
  if (sessionToken) url.searchParams.set("sessiontoken", sessionToken);
  const response = await fetch(url, { cache: "no-store" });
  const payload = await response.json();
  return NextResponse.json(payload, { status: response.status });
}
