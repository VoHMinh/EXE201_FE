"use client";

import {
  ArrowLeft,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  X,
  ChevronRight,
  BarChart3,
  CalendarDays,
  ImageIcon,
  Info,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useMemo } from "react";

import { mockStores, mockReviewHistory } from "@/lib/admin-mock-data";

const dayLabels = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

function verificationColor(status: string) {
  switch (status) {
    case "PENDING": return "bg-amber-100 text-amber-700 border-amber-200";
    case "VERIFIED": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "CHANGES_REQUESTED": return "bg-orange-100 text-orange-700 border-orange-200";
    case "REJECTED": return "bg-red-100 text-red-700 border-red-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function operationalColor(status: string) {
  switch (status) {
    case "ACTIVE": return "bg-emerald-100 text-emerald-700";
    case "PAUSED": return "bg-amber-100 text-amber-700";
    case "SUSPENDED": return "bg-red-100 text-red-700";
    default: return "bg-gray-100 text-gray-600";
  }
}

function statusIcon(action: string) {
  switch (action) {
    case "Approved": return <CheckCircle className="size-4 text-emerald-500" />;
    case "Rejected": return <XCircle className="size-4 text-red-500" />;
    case "Changes Requested": return <AlertCircle className="size-4 text-orange-500" />;
    default: return <Clock className="size-4 text-blue-500" />;
  }
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

type TabKey = "info" | "images" | "schedule" | "performance" | "history";

const tabs: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "info", label: "Thông Tin", icon: Info },
  { key: "images", label: "Hình Ảnh", icon: ImageIcon },
  { key: "schedule", label: "Lịch Hoạt Động", icon: CalendarDays },
  { key: "performance", label: "Hiệu Suất", icon: BarChart3 },
  { key: "history", label: "Lịch Sử Xét Duyệt", icon: Clock },
];

export function AdminStoreDetailV2() {
  const params = useParams<{ storeId: string }>();
  const store = useMemo(() => mockStores.find((s) => s.id === params.storeId), [params.storeId]);

  const [activeTab, setActiveTab] = useState<TabKey>("info");
  const [modal, setModal] = useState<"changes" | "reject" | "verify" | null>(null);
  const [note, setNote] = useState("");

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <AlertTriangle className="size-16 text-[#d9d8d0]" />
        <p className="mt-4 text-lg font-medium text-[#687063]">Không tìm thấy cửa hàng</p>
        <Link href="/admin/stores" className="mt-3 text-sm font-medium text-[#1A5C3A] hover:underline">← Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#9ca396]">
          <Link href="/admin" className="hover:text-[#1A5C3A]">Admin</Link>
          <ChevronRight className="size-3" />
          <Link href="/admin/stores" className="hover:text-[#1A5C3A]">Stores</Link>
          <ChevronRight className="size-3" />
          <span className="font-medium text-[#171815]">{store.name}</span>
        </div>

        {/* Cover banner */}
        <div className="relative overflow-hidden rounded-xl">
          <div
            className="h-48 bg-cover bg-center"
            style={{ backgroundImage: `url(${store.coverImageUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6">
            <div className="flex items-center gap-4">
              <Link href="/admin/stores" className="flex size-9 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30">
                <ArrowLeft className="size-4" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-white">{store.name}</h1>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${verificationColor(store.verificationStatus)}`}>
                    {store.verificationStatus}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${operationalColor(store.status)}`}>
                    {store.status}
                  </span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                    {store.category}
                  </span>
                </div>
              </div>
            </div>
            {store.avgRating > 0 && (
              <div className="flex items-center gap-1 rounded-lg bg-white/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {store.avgRating.toFixed(1)}
                <span className="text-white/70">({store.totalRatings})</span>
              </div>
            )}
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-[#e1e0d8] bg-white p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all
                  ${activeTab === tab.key ? "bg-[#1A5C3A] text-white shadow-sm" : "text-[#687063] hover:bg-[#f0efe8]"}
                `}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="rounded-xl border border-[#e1e0d8] bg-white">
          {activeTab === "info" && (
            <div className="p-6">
              <div className="grid gap-px rounded-lg border border-[#f0efe8] bg-[#f0efe8] sm:grid-cols-2">
                <InfoCell label="Tên cửa hàng" value={store.name} />
                <InfoCell label="Slug" value={store.slug} />
                <InfoCell label="Mô tả" value={store.description} />
                <InfoCell label="Điện thoại" value={store.phone} />
                <InfoCell label="Email" value={store.email} />
                <InfoCell label="Địa chỉ" value={store.address} />
                <InfoCell label="Quận/Huyện" value={store.district} />
                <InfoCell label="Thành phố" value={store.city} />
                <div className="sm:col-span-2">
                  <InfoCell label="Hướng dẫn pickup" value={store.pickupInstructions} />
                </div>
              </div>
              {/* Mini map placeholder */}
              <div className="mt-4 flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-[#e1e0d8] bg-[#f9faf7]">
                <p className="text-sm text-[#9ca396]">🗺️ Map — {store.lat.toFixed(4)}, {store.lng.toFixed(4)}</p>
              </div>
            </div>
          )}

          {activeTab === "images" && (
            <div className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Storefront", url: store.storefrontImageUrl },
                  { label: "Menu", url: store.menuImageUrl },
                  { label: "Cover", url: store.coverImageUrl },
                  { label: "Logo", url: store.logoUrl },
                ].map((img) => (
                  <div key={img.label} className="overflow-hidden rounded-lg border border-[#e1e0d8]">
                    <div className="h-44 bg-cover bg-center" style={{ backgroundImage: `url(${img.url})` }} />
                    <div className="border-t border-[#f0efe8] px-4 py-2">
                      <p className="text-xs font-medium text-[#687063]">{img.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="p-6">
              {store.schedules.length > 0 ? (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#f0efe8] text-xs font-medium uppercase text-[#9ca396]">
                      <th className="py-2 text-left">Ngày</th>
                      <th className="py-2 text-left">Giờ mở</th>
                      <th className="py-2 text-left">Giờ đóng</th>
                      <th className="py-2 text-left">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0efe8]">
                    {store.schedules.map((sch) => (
                      <tr key={sch.dayOfWeek} className="hover:bg-[#f9faf7]">
                        <td className="py-3 font-medium text-[#171815]">{dayLabels[sch.dayOfWeek]}</td>
                        <td className="py-3 text-[#687063]">{sch.openTime}</td>
                        <td className="py-3 text-[#687063]">{sch.closeTime}</td>
                        <td className="py-3">
                          {sch.isOpen ? (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">MỞ</span>
                          ) : (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-600">ĐÓNG</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="py-8 text-center text-sm text-[#9ca396]">Chưa thiết lập lịch hoạt động</p>
              )}
            </div>
          )}

          {activeTab === "performance" && (
            <div className="space-y-6 p-6">
              {/* Reliability stats */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-[#171815]">Độ Tin Cậy</h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <MiniStat label="Túi đã niêm yết" value={store.reliability.totalBagsListed} />
                  <MiniStat label="Túi đã bán" value={store.reliability.totalBagsSold} />
                  <MiniStat label="Túi đã giao" value={store.reliability.totalBagsFulfilled} />
                  <MiniStat label="No-show" value={store.reliability.totalBagsNoShow} accent="red" />
                  <MiniStat label="Cảnh báo" value={store.reliability.warningCount} accent={store.reliability.warningCount > 0 ? "red" : undefined} />
                </div>
                {/* Fulfillment rate */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#687063]">Tỷ lệ hoàn thành</span>
                    <span className="font-semibold text-[#171815]">{store.reliability.fulfillmentRate}%</span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#f0efe8]">
                    <div
                      className={`h-full rounded-full transition-all ${store.reliability.fulfillmentRate >= 95 ? "bg-emerald-500" : store.reliability.fulfillmentRate >= 85 ? "bg-amber-500" : "bg-red-500"}`}
                      style={{ width: `${store.reliability.fulfillmentRate}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-[#171815]">Đánh Giá</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-bold text-[#171815]">{store.avgRating.toFixed(1)}</span>
                    <Star className="size-6 fill-amber-400 text-amber-400" />
                  </div>
                  <p className="text-sm text-[#687063]">{store.totalRatings} đánh giá</p>
                </div>
                {store.isUnderReview && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
                    <AlertTriangle className="size-4" />
                    Cửa hàng đang bị xem xét lại
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="p-6">
              <div className="space-y-0">
                {mockReviewHistory.map((entry, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex size-8 items-center justify-center rounded-full bg-[#f0efe8]">
                        {statusIcon(entry.action)}
                      </div>
                      {i < mockReviewHistory.length - 1 && <div className="w-px flex-1 bg-[#e1e0d8]" />}
                    </div>
                    <div className="pb-6">
                      <p className="text-sm font-medium text-[#171815]">{entry.action}</p>
                      <p className="mt-0.5 text-xs text-[#9ca396]">{entry.adminName} · {formatDate(entry.date)}</p>
                      {entry.note && (
                        <p className="mt-1 rounded border border-[#f0efe8] bg-[#f9faf7] px-3 py-2 text-xs text-[#687063]">{entry.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom sticky action bar */}
      <div className="sticky bottom-0 mt-6 flex items-center justify-end gap-3 rounded-xl border border-[#e1e0d8] bg-white px-6 py-4 shadow-lg">
        <button onClick={() => setModal("changes")} className="flex items-center gap-1.5 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700 transition-all hover:bg-orange-100">
          <AlertCircle className="size-4" />
          Yêu Cầu Chỉnh Sửa
        </button>
        <button onClick={() => setModal("reject")} className="flex items-center gap-1.5 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 transition-all hover:bg-red-50">
          <XCircle className="size-4" />
          Từ Chối
        </button>
        <button onClick={() => setModal("verify")} className="flex items-center gap-1.5 rounded-lg bg-[#1A5C3A] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#164e32]">
          <CheckCircle className="size-4" />
          Xác Minh Cửa Hàng
        </button>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#e1e0d8] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#171815]">
                {modal === "verify" ? "Xác nhận xác minh" : modal === "reject" ? "Từ chối cửa hàng" : "Yêu cầu chỉnh sửa"}
              </h3>
              <button onClick={() => { setModal(null); setNote(""); }} className="rounded-lg p-1 text-[#9ca396] hover:bg-[#f0efe8]">
                <X className="size-5" />
              </button>
            </div>
            {modal === "verify" ? (
              <p className="mt-3 text-sm text-[#687063]">Bạn có chắc chắn muốn xác minh &quot;{store.name}&quot;?</p>
            ) : (
              <div className="mt-3">
                <label className="block text-sm font-medium text-[#687063]">Ghi chú</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={modal === "reject" ? "Lý do từ chối..." : "Những điểm cần chỉnh sửa..."}
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
                />
              </div>
            )}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => { setModal(null); setNote(""); }} className="rounded-lg border border-[#e1e0d8] px-4 py-2 text-sm font-medium text-[#687063] hover:bg-[#f0efe8]">Hủy</button>
              <button className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${modal === "verify" ? "bg-[#1A5C3A] hover:bg-[#164e32]" : modal === "reject" ? "bg-red-600 hover:bg-red-700" : "bg-orange-600 hover:bg-orange-700"}`}>
                {modal === "verify" ? "Xác minh" : modal === "reject" ? "Từ chối" : "Gửi yêu cầu"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white px-5 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-[#9ca396]">{label}</p>
      <p className="mt-1 text-sm text-[#171815]">{value || "Chưa cung cấp"}</p>
    </div>
  );
}

function MiniStat({ label, value, accent }: { label: string; value: number; accent?: "red" }) {
  return (
    <div className="rounded-lg border border-[#e1e0d8] bg-[#f9faf7] px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-[#9ca396]">{label}</p>
      <p className={`mt-1 text-xl font-bold ${accent === "red" ? "text-red-600" : "text-[#171815]"}`}>{value}</p>
    </div>
  );
}
