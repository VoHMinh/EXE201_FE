"use client";

import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { BagCard } from "@/components/customer/customer-discovery";
import { GoongMap } from "@/components/map/goong-map";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PublicBagSummary, StoreDetail, publicApi } from "@/lib/auth-api";

export function StoreDetailView() {
  const { slug } = useParams<{ slug: string }>();
  const [store, setStore] = useState<StoreDetail | null>(null);
  const [bags, setBags] = useState<PublicBagSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => { void (async () => { try { const detail = await publicApi.storeBySlug(slug, "store_detail"); setStore(detail.result ?? null); if (detail.result?.id) { const storeBags = await publicApi.storeBags(detail.result.id); setBags(storeBags.result ?? []); } } catch (error) { setMessage(error instanceof Error ? error.message : String(error)); } finally { setLoading(false); } })(); }, [slug]);
  if (loading) return <main className="flex min-h-[100dvh] items-center justify-center"><Loader2 className="animate-spin" /> Loading</main>;
  if (!store) return <main className="p-8">{message || "Store not found"}</main>;
  const images = [store.coverImageUrl, store.logoUrl, ...(store.galleryImageUrls ?? [])].filter(Boolean) as string[];
  return <main className="min-h-[100dvh] bg-[#f7f7f4] px-4 py-6 text-[#171815] md:px-8"><div className="mx-auto max-w-7xl space-y-6"><Link href="/customer" className="text-sm underline">Quay lại discovery</Link><section className="grid gap-6 lg:grid-cols-[1fr_420px]"><Card className="rounded-lg border-[#d9d8d0] shadow-none"><CardHeader>{store.coverImageUrl ? <Image unoptimized src={store.coverImageUrl} alt={store.name} width={960} height={540} className="mb-4 h-72 w-full object-cover" /> : null}<CardTitle className="text-4xl">{store.name}</CardTitle><div className="flex flex-wrap gap-2"><Badge>{store.category}</Badge><Badge variant="secondary">{store.district}</Badge><Badge variant="secondary">{store.avgRating ?? 0} rating</Badge></div></CardHeader><CardContent className="space-y-4"><p>{store.description}</p><p className="text-sm text-[#5d6258]">{store.address}</p><div className="grid grid-cols-2 gap-2">{images.map((src) => <Image unoptimized key={src} src={src} alt="Store" width={640} height={320} className="h-36 w-full object-cover" />)}</div></CardContent></Card><GoongMap points={[{ lat: store.lat, lng: store.lng, label: store.name }]} /></section><section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{bags.map((bag) => <BagCard key={bag.bagId} bag={bag} />)}</section></div></main>;
}
