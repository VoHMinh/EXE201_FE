"use client";

import { Eye, Loader2, RefreshCcw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StoreDetail, VerificationStatus, adminStoreApi, authApi } from "@/lib/auth-api";
import { getStoredAccessToken, redirectPathForRole, setStoredAccessToken } from "@/lib/auth-session";

const statuses: VerificationStatus[] = ["PENDING", "CHANGES_REQUESTED", "VERIFIED", "REJECTED"];

export function AdminStoresList() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<VerificationStatus>("PENDING");
  const [stores, setStores] = useState<StoreDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function boot() {
    setLoading(true);
    try {
      let accessToken = getStoredAccessToken();
      if (!accessToken) {
        const refresh = await authApi.refresh();
        accessToken = refresh.result?.access_token ?? "";
        if (accessToken) setStoredAccessToken(accessToken);
      }
      const me = await authApi.me(accessToken);
      if (!me.result?.roles?.includes("ADMIN")) {
        window.location.href = redirectPathForRole(me.result?.roles?.[0] ?? "CUSTOMER");
        return;
      }
      setToken(accessToken);
      await load(accessToken, status);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  }

  async function load(accessToken = token, nextStatus = status) {
    const response = await adminStoreApi.list(accessToken, nextStatus);
    setStores(response.result?.content ?? []);
  }

  const bootEffect = useEffectEvent(boot);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void bootEffect();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function switchStatus(next: VerificationStatus) {
    setStatus(next);
    setLoading(true);
    try { await load(token, next); } finally { setLoading(false); }
  }

  return <main className="min-h-[100dvh] bg-[#f7f7f4] px-4 py-6 text-[#171815] md:px-8"><div className="mx-auto max-w-7xl space-y-6"><header className="border border-[#d9d8d0] bg-[#ecefe8] p-5"><Badge className="bg-[#18563f]">Admin</Badge><h1 className="mt-2 text-3xl font-semibold">Duyệt hồ sơ cửa hàng</h1><p className="text-sm text-[#5d6258]">Approve store để khách hàng thấy cửa hàng và bag.</p></header><div className="flex flex-wrap gap-2">{statuses.map((item) => <Button key={item} variant={status === item ? "default" : "outline"} onClick={() => void switchStatus(item)}>{item}</Button>)}<Button variant="outline" onClick={() => void load()}><RefreshCcw /> Reload</Button></div>{message ? <p className="text-sm text-red-700">{message}</p> : null}{loading ? <div className="flex items-center gap-2"><Loader2 className="animate-spin" /> Loading</div> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{stores.map((store) => <Card key={store.id} className="rounded-lg border-[#d9d8d0] shadow-none"><CardHeader><CardTitle className="line-clamp-1">{store.name}</CardTitle><CardDescription>{store.address}</CardDescription></CardHeader><CardContent className="space-y-3"><div className="flex flex-wrap gap-2"><Badge>{store.verificationStatus}</Badge><Badge variant="secondary">{store.category}</Badge><Badge variant="secondary">{store.district || "No district"}</Badge></div>{store.coverImageUrl ? <Image unoptimized src={store.coverImageUrl} alt={store.name} width={640} height={320} className="h-36 w-full object-cover" /> : null}<Link href={`/admin/stores/${store.id}`}><Button className="w-full"><Eye /> Xem hồ sơ</Button></Link></CardContent></Card>)}</div>}</div></main>;
}
