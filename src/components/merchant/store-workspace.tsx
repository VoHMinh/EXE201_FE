"use client";

import { Boxes, Loader2, LogOut, MapPin, Store } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MerchantBag, StoreDetail, authApi, storeWorkspaceApi } from "@/lib/auth-api";
import { clearStoredAccessToken, getStoredAccessToken } from "@/lib/auth-session";

export function StoreWorkspace() {
  const router = useRouter();
  const [store, setStore] = useState<StoreDetail | null>(null);
  const [bags, setBags] = useState<MerchantBag[]>([]);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      const token = getStoredAccessToken();
      const me = await authApi.me(token);
      if (me.result?.mustChangePassword) {
        router.replace("/change-initial-password");
        return;
      }
      setRole(me.result?.roles?.[0] ?? "");
      const current = await storeWorkspaceApi.me(token);
      setStore(current.result ?? null);
      if (current.result) {
        const bagResult = await storeWorkspaceApi.bags(token, current.result.id);
        setBags(bagResult.result?.content ?? []);
      }
      setLoading(false);
    })();
  }, [router]);

  if (loading) return <main className="flex min-h-[100dvh] items-center justify-center"><Loader2 className="animate-spin" /></main>;
  return (
    <main className="min-h-[100dvh] bg-[#f5f6f2] p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex items-center justify-between border border-[#d7dbd2] bg-white p-5">
          <div><Badge>{role}</Badge><h1 className="mt-2 text-2xl font-semibold">{store?.name}</h1><p className="text-sm text-[#596157]">Không gian vận hành của chi nhánh được cấp.</p></div>
          <Button variant="outline" onClick={() => { clearStoredAccessToken(); router.replace("/login"); }}><LogOut /> Đăng xuất</Button>
        </header>
        <section className="grid gap-4 md:grid-cols-3">
          <Summary icon={<Store />} label="Trạng thái cửa hàng" value={store?.status ?? "-"} />
          <Summary icon={<Boxes />} label="Surprise Bag" value={String(bags.length)} />
          <Summary icon={<MapPin />} label="Địa chỉ" value={store?.address ?? "-"} />
        </section>
        <section className="border border-[#d7dbd2] bg-white">
          <div className="border-b border-[#d7dbd2] p-5"><h2 className="font-semibold">Danh sách bag</h2><p className="text-sm text-[#596157]">STAFF xem và cập nhật tồn kho; MANAGER được quản lý bag.</p></div>
          <div className="divide-y divide-[#e2e4df]">{bags.map((bag) => <div key={bag.id} className="grid gap-2 p-4 md:grid-cols-[1fr_auto_auto]"><div><p className="font-medium">{bag.name}</p><p className="text-sm text-[#596157]">{bag.pickupStartTime} - {bag.pickupEndTime}</p></div><Badge variant="secondary">{bag.status}</Badge><span className="text-sm font-medium">Còn {bag.todayStock?.available ?? 0}</span></div>)}</div>
        </section>
      </div>
    </main>
  );
}

function Summary({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return <Card className="rounded-lg border-[#d7dbd2] shadow-none"><CardHeader className="pb-2"><CardDescription className="flex items-center gap-2">{icon}{label}</CardDescription></CardHeader><CardContent><CardTitle className="text-base">{value}</CardTitle></CardContent></Card>;
}
