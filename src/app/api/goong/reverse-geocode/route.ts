import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const lat = request.nextUrl.searchParams.get("lat");
  const lng = request.nextUrl.searchParams.get("lng");
  const apiKey = process.env.GOONG_REST_API_KEY;
  if (!apiKey) return NextResponse.json({ results: [], message: "Missing GOONG_REST_API_KEY" });
  if (!lat || !lng) return NextResponse.json({ results: [] });
  const url = new URL("https://rsapi.goong.io/Geocode");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("latlng", `${lat},${lng}`);
  const response = await fetch(url, { cache: "no-store" });
  return NextResponse.json(await response.json(), { status: response.status });
}
