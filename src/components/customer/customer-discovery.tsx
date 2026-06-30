"use client";

import { Loader2, LocateFixed, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";

import { GoongMap } from "@/components/map/goong-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PublicBagSummary, StoreCategory, getEngagementSessionId, publicApi } from "@/lib/auth-api";

const categories: Array<StoreCategory | ""> = ["", "BAKERY", "RESTAURANT", "CAFE", "GROCERY", "CONVENIENCE"];

export function CustomerDiscovery() {
  const [bags, setBags] = useState<PublicBagSummary[]>([]);
  const [district, setDistrict] = useState("District 1");
  const [category, setCategory] = useState<string>("");
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function search(useGps = false) {
    setLoading(true);
    setMessage("");
    try {
      let params: Record<string, string | number | undefined> = { category, sort: position ? "distance" : "pickup_time", limit: 50 };
      if (useGps && navigator.geolocation) {
        const coords = await new Promise<GeolocationCoordinates>((resolve, reject) => navigator.geolocation.getCurrentPosition((value) => resolve(value.coords), reject));
        setPosition({ lat: coords.latitude, lng: coords.longitude });
        params = { ...params, lat: coords.latitude, lng: coords.longitude, radius: 5, sort: "distance" };
      } else if (position) params = { ...params, lat: position.lat, lng: position.lng, radius: 5, sort: "distance" };
      else params = { ...params, district };
      const response = await publicApi.nearbyBags(params);
      setBags(response.result ?? []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  }

  const initialSearch = useEffectEvent(search);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void initialSearch(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return <main className="min-h-[100dvh] bg-[#f7f7f4] px-4 py-6 text-[#171815] md:px-8"><div className="mx-auto max-w-7xl space-y-6"><header className="border border-[#d9d8d0] bg-[#ecefe8] p-5"><Badge className="bg-[#18563f]">Customer</Badge><h1 className="mt-2 text-3xl font-semibold">Surprise Bag gần bạn</h1><p className="text-sm text-[#5d6258]">Bật GPS để sort theo khoảng cách, hoặc dùng district fallback.</p></header><section className="grid gap-3 md:grid-cols-[1fr_220px_140px_140px]"><Input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="District fallback" /><select className="h-10 border border-input bg-background px-3 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((item) => <option key={item || "ALL"} value={item}>{item || "ALL CATEGORY"}</option>)}</select><Button onClick={() => void search(false)}><Search /> Tìm</Button><Button variant="outline" onClick={() => void search(true)}><LocateFixed /> GPS</Button></section>{message ? <p className="text-sm text-red-700">{message}</p> : null}<section className="grid gap-6 lg:grid-cols-[1fr_420px]"><div className="grid gap-4 md:grid-cols-2">{loading ? <div className="flex items-center gap-2"><Loader2 className="animate-spin" /> Loading</div> : bags.map((bag) => <BagCard key={bag.bagId} bag={bag} />)}</div><GoongMap points={bags.map((bag) => ({ lat: bag.lat, lng: bag.lng, label: bag.storeName }))} /></section></div></main>;
}

export function BagCard({ bag }: { bag: PublicBagSummary }) {
  function track(eventType: "STORE_CARD_CLICK" | "BAG_CARD_CLICK") {
    void publicApi.trackEngagement({
      eventType,
      storeId: bag.storeId,
      bagId: bag.bagId,
      source: "customer_discovery",
      sessionId: getEngagementSessionId(),
    }).catch(() => undefined);
  }

  return <Card className={`rounded-lg border-[#d9d8d0] shadow-none ${bag.soldOut ? "opacity-60" : ""}`}><CardHeader>{bag.storeCoverImageUrl ? <Image unoptimized src={bag.storeCoverImageUrl} alt={bag.storeName} width={640} height={320} className="mb-3 h-36 w-full object-cover" /> : null}<CardTitle>{bag.name}</CardTitle><CardDescription>{bag.storeName}</CardDescription></CardHeader><CardContent className="space-y-3"><div className="flex flex-wrap gap-2"><Badge>{bag.category}</Badge><Badge variant="secondary">{bag.available} left</Badge>{bag.distanceKm != null ? <Badge variant="secondary">{bag.distanceKm} km</Badge> : null}</div><p className="text-sm text-[#5d6258]">{bag.pickupStartTime} - {bag.pickupEndTime}</p><p className="text-xl font-semibold">{Number(bag.currentSalePrice).toLocaleString("vi-VN")}đ</p><div className="grid grid-cols-2 gap-2"><Link href={`/stores/${bag.storeSlug}`} onClick={() => track("STORE_CARD_CLICK")}><Button variant="outline" className="w-full">Cửa hàng</Button></Link><Link href={`/bags/${bag.bagId}`} onClick={() => track("BAG_CARD_CLICK")}><Button className="w-full">Chi tiết</Button></Link></div></CardContent></Card>;
}
