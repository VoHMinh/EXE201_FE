"use client";

import { Activity, BarChart3, Boxes, Loader2, LogOut, MapPin, MousePointerClick, Store } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MerchantBag, StoreDetail, StoreEngagementAnalytics, authApi, storeWorkspaceApi } from "@/lib/auth-api";
import { clearStoredAccessToken, getStoredAccessToken } from "@/lib/auth-session";

export function StoreWorkspace() {
  const router = useRouter();
  const [store, setStore] = useState<StoreDetail | null>(null);
  const [bags, setBags] = useState<MerchantBag[]>([]);
  const [analytics, setAnalytics] = useState<StoreEngagementAnalytics | null>(null);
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
        try {
          const analyticsResult = await storeWorkspaceApi.engagementAnalytics(token, current.result.id);
          setAnalytics(analyticsResult.result ?? null);
        } catch {
          setAnalytics(null);
        }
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
        <StoreAnalyticsPanel analytics={analytics} />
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

function StoreAnalyticsPanel({ analytics }: { analytics: StoreEngagementAnalytics | null }) {
  const overview = analytics?.overview;
  const hourly = analytics?.hourly ?? [];
  const maxEvents = Math.max(1, ...hourly.map((item) => item.totalEvents));

  return (
    <section className="border border-[#d7dbd2] bg-white">
      <div className="border-b border-[#d7dbd2] p-5">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-5 text-[#18563f]" />
          <h2 className="font-semibold">Thống kê lượt xem cửa hàng</h2>
        </div>
        <p className="mt-1 text-sm text-[#596157]">Dữ liệu từ lượt mở store/bag, click card, đơn đã thanh toán và doanh thu trong 30 ngày gần nhất.</p>
      </div>
      <div className="grid gap-4 p-5 md:grid-cols-4">
        <Summary icon={<Activity />} label="Store views" value={number(overview?.storeViews)} />
        <Summary icon={<MousePointerClick />} label="Card clicks" value={number((overview?.storeCardClicks ?? 0) + (overview?.bagCardClicks ?? 0))} />
        <Summary icon={<Boxes />} label="Bag views" value={number(overview?.bagViews)} />
        <Summary icon={<Store />} label="Paid conversion" value={`${overview?.paidOrderConversionRate ?? 0}%`} />
      </div>
      <div className="grid gap-5 px-5 pb-5 lg:grid-cols-[1fr_360px]">
        <div className="border border-[#e2e4df] bg-[#f8f9f6] p-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-semibold">Khung giờ được xem nhiều</span>
            <span className="text-[#596157]">{number(overview?.totalEngagements)} events</span>
          </div>
          {hourly.length ? <div className="grid grid-cols-12 items-end gap-1">
            {hourly.map((item) => (
              <div key={item.hour} className="flex min-w-0 flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end bg-white px-1">
                  <div className="w-full bg-[#18563f]" style={{ height: `${Math.max((item.totalEvents / maxEvents) * 100, 8)}%` }} title={`${item.hour}h: ${item.totalEvents} events`} />
                </div>
                <span className="text-[10px] font-semibold text-[#596157]">{item.hour}h</span>
              </div>
            ))}
          </div> : <p className="text-sm text-[#596157]">Chưa có event. Seed demo hoặc traffic thật sẽ hiển thị tại đây.</p>}
        </div>
        <div className="border border-[#e2e4df] p-4">
          <h3 className="font-semibold">Top bag được quan tâm</h3>
          <div className="mt-3 divide-y divide-[#e2e4df]">
            {(analytics?.topBags ?? []).slice(0, 5).map((bag) => (
              <div key={bag.bagId} className="py-3">
                <p className="font-medium">{bag.bagName}</p>
                <p className="text-sm text-[#596157]">{number(bag.views)} views · {number(bag.cardClicks)} clicks</p>
              </div>
            ))}
            {!analytics?.topBags?.length ? <p className="py-3 text-sm text-[#596157]">Chưa có dữ liệu bag view.</p> : null}
          </div>
          <div className="mt-4 border-t border-[#e2e4df] pt-4 text-sm text-[#596157]">
            <p>Đơn paid: <strong className="text-[#171815]">{number(overview?.paidOrders)}</strong></p>
            <p>Túi đã bán: <strong className="text-[#171815]">{number(overview?.bagsSold)}</strong></p>
            <p>Doanh thu: <strong className="text-[#171815]">{money(overview?.grossRevenue)}</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function number(value?: number) {
  return Number(value ?? 0).toLocaleString("vi-VN");
}

function money(value?: number) {
  return `${Number(value ?? 0).toLocaleString("vi-VN")}đ`;
}
