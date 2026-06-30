"use client";

import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { GoongMap } from "@/components/map/goong-map";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PublicBagSummary, publicApi } from "@/lib/auth-api";

export function BagDetailView() {
  const { bagId } = useParams<{ bagId: string }>();
  const [bag, setBag] = useState<PublicBagSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  useEffect(() => { void (async () => { try { const response = await publicApi.bagDetail(bagId, "bag_detail"); setBag(response.result ?? null); } catch (error) { setMessage(error instanceof Error ? error.message : String(error)); } finally { setLoading(false); } })(); }, [bagId]);
  if (loading) return <main className="flex min-h-[100dvh] items-center justify-center"><Loader2 className="animate-spin" /> Loading</main>;
  if (!bag) return <main className="p-8">{message || "Bag not found"}</main>;
  const images = [bag.storeCoverImageUrl, ...(bag.photos ?? [])].filter(Boolean) as string[];
  return <main className="min-h-[100dvh] bg-[#f7f7f4] px-4 py-6 text-[#171815] md:px-8"><div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_420px]"><Card className="rounded-lg border-[#d9d8d0] shadow-none"><CardHeader>{images[0] ? <Image unoptimized src={images[0]} alt={bag.name} width={960} height={540} className="mb-4 h-72 w-full object-cover" /> : null}<CardTitle className="text-4xl">{bag.name}</CardTitle><div className="flex flex-wrap gap-2"><Badge>{bag.category}</Badge><Badge variant="secondary">{bag.available} left</Badge><Badge variant="secondary">{bag.pickupStartTime} - {bag.pickupEndTime}</Badge></div></CardHeader><CardContent className="space-y-4"><p>{bag.description}</p><p className="text-3xl font-semibold">{Number(bag.currentSalePrice).toLocaleString("vi-VN")}đ</p><p className="text-sm text-[#5d6258]">{bag.storeName} - {bag.storeAddress}</p><Link className="underline" href={`/stores/${bag.storeSlug}`}>Xem cửa hàng</Link></CardContent></Card><GoongMap points={[{ lat: bag.lat, lng: bag.lng, label: bag.storeName }]} /></div></main>;
}
