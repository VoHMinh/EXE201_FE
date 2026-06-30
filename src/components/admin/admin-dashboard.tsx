"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  Filter,
  Flag,
  ReceiptText,
  RefreshCcw,
  Store,
  TrendingUp,
} from "lucide-react";

import { dashboardKPIs } from "@/lib/admin-mock-data";
import { cn } from "@/lib/utils";

type Tone = "green" | "amber" | "red" | "blue" | "slate";

const businessKpis = [
  {
    label: "GMV hôm nay",
    value: "14,2tr",
    helper: "+8,3% vs hôm qua",
    tone: "green" as Tone,
    icon: CircleDollarSign,
    href: "/admin/analytics/sales",
  },
  {
    label: "Đơn hoàn thành",
    value: "284",
    helper: "+12 đơn",
    tone: "green" as Tone,
    icon: ReceiptText,
    href: "/admin/orders",
  },
  {
    label: "Completion rate",
    value: "94,1%",
    helper: "-1,2 điểm",
    down: true,
    tone: "red" as Tone,
    icon: CheckCircle2,
    href: "/admin/analytics/funnel",
  },
  {
    label: "Stores đang bán",
    value: "47",
    helper: "/312 active",
    tone: "slate" as Tone,
    icon: Store,
    href: "/admin/stores",
  },
];

const operations = [
  {
    label: "Merchant chờ duyệt",
    value: String(dashboardKPIs.pendingMerchants),
    helper: "Lâu nhất 2 ngày",
    tone: "amber" as Tone,
    icon: Briefcase,
    href: "/admin/merchants",
  },
  {
    label: "Store chờ xác minh",
    value: "3",
    helper: "Có 1 changes requested",
    tone: "amber" as Tone,
    icon: Store,
    href: "/admin/stores",
  },
  {
    label: "Hoàn tiền chờ xử lý",
    value: String(dashboardKPIs.pendingRefunds),
    helper: "Tổng: 61.000đ",
    tone: "red" as Tone,
    icon: RefreshCcw,
    href: "/admin/orders",
  },
  {
    label: "Khiếu nại mới",
    value: "0",
    helper: "Không có",
    tone: "blue" as Tone,
    icon: Flag,
    href: "/admin/orders",
  },
];

const gmvTrend = [
  { label: "T2", value: 8.6, orders: 168 },
  { label: "T3", value: 10.4, orders: 196 },
  { label: "T4", value: 9.8, orders: 181 },
  { label: "T5", value: 12.7, orders: 238 },
  { label: "T6", value: 11.9, orders: 221 },
  { label: "T7", value: 13.2, orders: 251 },
  { label: "CN", value: 14.2, orders: 284 },
];

const funnel = [
  { label: "Xem bag", value: "1.240", percent: 100, helper: "100% lượt xem" },
  { label: "Bấm đặt túi", value: "72%", percent: 72 },
  { label: "Đặt hàng", value: "48%", percent: 48 },
  { label: "Hoàn tất", value: "94,1%", percent: 94.1 },
];

const funnelDetails = [
  { value: "1.240", helper: "100% lượt xem" },
  { value: "893", helper: "72% từ lượt xem" },
  { value: "595", helper: "48% từ lượt xem" },
  { value: "560", helper: "94,1% sau đặt hàng" },
];

const funnelInsights = [
  { label: "Rơi nhiều nhất", value: "-298", helper: "đặt túi -> thanh toán", tone: "red" as Tone },
  { label: "Cần can thiệp", value: "333", helper: "người xem chưa đặt túi", tone: "amber" as Tone },
  { label: "GMV có thể cứu", value: "~7,1tr", helper: "nếu giảm 20% drop-off", tone: "green" as Tone },
];

const topStores = [
  { name: "Tiệm Bánh Hạnh Phúc", gmv: "1,8tr", orders: 38, trend: "up" },
  { name: "Cơm Tấm Bụi SG", gmv: "1,5tr", orders: 32, trend: "up" },
  { name: "The Coffee House", gmv: "1,2tr", orders: 28, trend: "up" },
  { name: "FreshMart Bình Thạnh", gmv: "0,9tr", orders: 19, trend: "down" },
];

const actionQueue = [
  {
    label: "FreshMart refund rate 8,4% cần xem xét",
    helper: "Vừa xong",
    priority: "URGENT",
    tone: "red" as Tone,
    href: "/admin/orders",
  },
  {
    label: "Hoàn tiền LB-006: Võ Minh Phúc chờ 14 giờ",
    helper: "14:00",
    priority: "HIGH",
    tone: "amber" as Tone,
    href: "/admin/orders",
  },
  {
    label: "Merchant Lê Minh Tuấn chờ duyệt 2 ngày",
    helper: "17/06",
    priority: "HIGH",
    tone: "amber" as Tone,
    href: "/admin/merchants/MCH-003",
  },
  {
    label: "Store GS25 Nguyễn Trãi changes requested",
    helper: "Quận 5",
    priority: "MED",
    tone: "blue" as Tone,
    href: "/admin/stores/STR-005",
  },
  {
    label: "2 merchant mới chờ duyệt hôm nay",
    helper: "Sáng nay",
    priority: "LOW",
    tone: "slate" as Tone,
    href: "/admin/merchants",
  },
];

export function AdminDashboard() {
  return (
    <div className="w-full space-y-5 text-[#171815]">
      <section className="rounded-xl border border-[#e1e0d8] bg-white px-5 py-4 shadow-sm shadow-[#1A5C3A]/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm leading-6 text-[#687063]">
              Tổng quan hoạt động LastBite hôm nay: doanh thu, conversion và việc cần xử lý.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Hôm qua", "Hôm nay", "7 ngày", "Tháng này"].map((item) => (
              <button
                key={item}
                className={cn(
                  "h-9 rounded-lg border px-4 text-sm font-semibold transition-colors",
                  item === "Hôm nay"
                    ? "border-[#1A5C3A] bg-[#1A5C3A] text-white"
                    : "border-[#e1e0d8] bg-[#FAFAF8] text-[#687063] hover:border-[#1A5C3A]/30 hover:text-[#171815]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <AlertBar />

      <section className="space-y-3">
        <SectionLabel>Chỉ số kinh doanh hôm nay</SectionLabel>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {businessKpis.map((kpi) => (
            <KpiTile key={kpi.label} {...kpi} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <SectionLabel>Việc cần xử lý hôm nay</SectionLabel>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {operations.map((kpi) => (
            <KpiTile key={kpi.label} {...kpi} compact />
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <GmvPanel />
        <FunnelPanel />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TopStoresPanel />
        <ActionQueue />
      </div>
    </div>
  );
}

function AlertBar() {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-[#f2c7be] bg-[#fff4f2] px-5 py-4 text-sm shadow-sm shadow-red-900/5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f8ded8] text-[#C0392B]">
          <AlertTriangle className="size-4" />
        </span>
        <div>
          <p className="font-semibold text-[#8f2c24]">2 cảnh báo cần xem hôm nay</p>
          <p className="mt-1 leading-6 text-[#7a514b]">
            FreshMart Bình Thạnh có refund rate 8,4% vượt ngưỡng 4% và conversion rate giảm 12%.
          </p>
        </div>
      </div>
      <Link href="/admin/analytics/refunds" className="shrink-0 rounded-lg border border-[#eeb7ad] px-3 py-2 text-xs font-semibold text-[#8f2c24] transition-colors hover:bg-white">
        Xem tất cả
      </Link>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7a8174]">{children}</p>;
}

function KpiTile({
  label,
  value,
  helper,
  tone,
  icon: Icon,
  href,
  down,
  compact,
}: {
  label: string;
  value: string;
  helper: string;
  tone: Tone;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  down?: boolean;
  compact?: boolean;
}) {
  const toneClasses = {
    green: "text-[#1A5C3A] border-l-[#1A5C3A] bg-[#f7fbf4]",
    amber: "text-[#9a6508] border-l-[#D68910] bg-[#fffaf0]",
    red: "text-[#C0392B] border-l-[#C0392B] bg-[#fff7f5]",
    blue: "text-[#2563EB] border-l-[#2563EB] bg-[#f5f8ff]",
    slate: "text-[#3f443b] border-l-[#9ca396] bg-white",
  }[tone];
  const iconTone = {
    green: "bg-[#e8f4eb] text-[#1A5C3A]",
    amber: "bg-[#fff0c9] text-[#9a6508]",
    red: "bg-[#fde4df] text-[#C0392B]",
    blue: "bg-[#e7efff] text-[#2563EB]",
    slate: "bg-[#f0efe8] text-[#687063]",
  }[tone];
  const TrendIcon = down ? ArrowDownRight : ArrowUpRight;

  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-xl border border-[#e1e0d8] border-l-4 p-4 shadow-sm shadow-[#1A5C3A]/5 transition-colors hover:border-[#cfd5ca] hover:bg-white",
        toneClasses,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-[0.08em] text-[#687063]">{label}</p>
          <p className={cn("mt-2 font-mono font-semibold tracking-tight", compact ? "text-2xl" : "text-3xl")}>{value}</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#687063]">
            {!compact && <TrendIcon className="size-3" />}
            {helper}
          </p>
        </div>
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors", iconTone)}>
          <Icon className="size-4" />
        </span>
      </div>
    </Link>
  );
}

function GmvPanel() {
  const max = Math.max(...gmvTrend.map((item) => item.value));
  const total = gmvTrend.reduce((sum, item) => sum + item.value, 0);
  const totalOrders = gmvTrend.reduce((sum, item) => sum + item.orders, 0);
  const bestDay = gmvTrend.reduce((best, item) => (item.value > best.value ? item : best), gmvTrend[0]);

  return (
    <Panel title="GMV 7 ngày gần đây" icon={TrendingUp}>
      <div className="rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
        <div className="mb-3 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-md bg-white px-3 py-2">
            <p className="text-[#687063]">Tổng 7 ngày</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#1A5C3A]">{total.toFixed(1).replace(".", ",")}tr</p>
          </div>
          <div className="rounded-md bg-white px-3 py-2">
            <p className="text-[#687063]">Đơn hàng</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#171815]">{totalOrders}</p>
          </div>
          <div className="rounded-md bg-white px-3 py-2">
            <p className="text-[#687063]">Cao nhất</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#171815]">{bestDay.label} · {bestDay.value.toString().replace(".", ",")}tr</p>
          </div>
        </div>
        <div className="flex items-end justify-between gap-2">
        {gmvTrend.map((item) => (
          <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div className="flex h-28 w-full items-end rounded bg-white px-1 pt-2">
              <div
                className={cn("relative flex w-full items-start justify-center rounded-t bg-[#1A5C3A]/75 px-1 pt-2", item.label === "CN" && "bg-[#1A5C3A]")}
                style={{ height: `${Math.max((item.value / max) * 100, 10)}%` }}
              >
                <span className="font-mono text-[11px] font-semibold leading-none text-white">{item.value.toString().replace(".", ",")}tr</span>
              </div>
            </div>
            <div className="text-center leading-tight">
              <p className="text-xs font-semibold text-[#4b5147]">{item.label}</p>
              <p className="font-mono text-[11px] text-[#7a8174]">{item.orders} đơn</p>
            </div>
          </div>
        ))}
      </div>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-2xl font-semibold text-[#1A5C3A]">14,2tr</p>
          <p className="mt-1 text-xs text-[#687063]">Hôm nay, đang cập nhật</p>
        </div>
        <Link href="/admin/analytics/sales" className="inline-flex h-8 items-center gap-2 rounded-lg border border-[#e1e0d8] px-3 text-xs font-semibold text-[#1A5C3A] transition-colors hover:bg-[#f0efe8]">
          <BarChart3 className="size-3.5" />
          Chi tiết
        </Link>
      </div>
    </Panel>
  );
}

function FunnelPanel() {
  return (
    <Panel title="Funnel đơn hàng hôm nay" icon={Filter}>
      <div className="space-y-3 rounded-lg border border-[#f0efe8] bg-[#FAFAF8] p-3">
        {funnel.map((stage, index) => {
          const detail = funnelDetails[index] ?? { value: stage.value, helper: `${stage.percent}%` };

          return (
            <div key={stage.label} className="grid grid-cols-[92px_1fr_92px] items-center gap-3 text-xs">
              <span className="font-semibold text-[#4b5147]">{stage.label}</span>
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#1A5C3A]">{detail.helper}</span>
                  <span className="font-mono text-[11px] font-semibold text-[#171815]">{stage.percent}%</span>
                </div>
                <div className="mt-1.5 h-3 rounded-sm bg-[#edf0ea]">
                  <div className="h-3 rounded-sm bg-[#1A5C3A]" style={{ width: `${Math.max(stage.percent, 6)}%` }} />
                </div>
              </div>
              <span className="text-right font-mono text-sm font-semibold text-[#171815]">{detail.value}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 rounded-lg bg-[#FAFAF8] px-3 py-2 text-xs leading-5 text-[#687063]">
        Drop-off lớn nhất: bước thanh toán giảm 24% sau khi khách bắt đầu đặt túi.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {funnelInsights.map((item) => (
          <div
            key={item.label}
            className={cn(
              "rounded-lg border px-3 py-2",
              item.tone === "red" && "border-[#f2c7be] bg-[#fff7f5]",
              item.tone === "amber" && "border-[#f4dfaa] bg-[#fffaf0]",
              item.tone === "green" && "border-[#cde4d4] bg-[#f7fbf4]",
            )}
          >
            <p className="text-[11px] font-semibold text-[#687063]">{item.label}</p>
            <p className={cn("mt-1 font-mono text-lg font-semibold", item.tone === "red" && "text-[#C0392B]", item.tone === "amber" && "text-[#9a6508]", item.tone === "green" && "text-[#1A5C3A]")}>{item.value}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-[#687063]">{item.helper}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function TopStoresPanel() {
  return (
    <Panel title="Top stores hôm nay (GMV)" icon={Store}>
      <div className="overflow-hidden rounded-lg border border-[#f0efe8]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAFAF8] text-xs uppercase tracking-[0.08em] text-[#7a8174]">
            <tr>
              <th className="px-3 py-2">Cửa hàng</th>
              <th className="px-3 py-2 text-right">GMV</th>
              <th className="px-3 py-2 text-right">Đơn</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0efe8]">
            {topStores.map((store) => (
              <tr key={store.name} className="transition-colors hover:bg-[#fbfbf7]">
                <td className="px-3 py-2 font-semibold text-[#171815]">{store.name}</td>
                <td className={cn("px-3 py-2 text-right font-mono font-semibold", store.trend === "down" ? "text-[#C0392B]" : "text-[#1A5C3A]")}>{store.gmv}</td>
                <td className="px-3 py-2 text-right font-mono text-[#687063]">{store.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function ActionQueue() {
  return (
    <Panel title="Việc cần làm ngay (ưu tiên)" icon={ReceiptText}>
      <div className="space-y-2">
        {actionQueue.map((item) => (
          <Link key={item.label} href={item.href} className="grid grid-cols-[10px_1fr_auto] items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[#FAFAF8]">
            <span className={cn("mt-1.5 size-2 rounded-full", item.tone === "red" && "bg-[#C0392B]", item.tone === "amber" && "bg-[#D68910]", item.tone === "blue" && "bg-[#2563EB]", item.tone === "slate" && "bg-[#9ca396]")} />
            <span className="min-w-0">
              <span className={cn("mr-2 rounded px-1.5 py-0.5 text-[10px] font-bold", item.tone === "red" && "bg-[#fde4df] text-[#C0392B]", item.tone === "amber" && "bg-[#fff0c9] text-[#9a6508]", item.tone === "blue" && "bg-[#e7efff] text-[#2563EB]", item.tone === "slate" && "bg-[#f0efe8] text-[#687063]")}>
                {item.priority}
              </span>
              <span className="text-sm font-semibold text-[#171815]">{item.label}</span>
            </span>
            <span className="whitespace-nowrap text-xs text-[#687063]">{item.helper}</span>
          </Link>
        ))}
      </div>
    </Panel>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#e1e0d8] bg-white p-5 shadow-sm shadow-[#1A5C3A]/5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="size-4 text-[#1A5C3A]" />
        <h2 className="text-sm font-semibold text-[#171815]">{title}</h2>
      </div>
      {children}
    </section>
  );
}
