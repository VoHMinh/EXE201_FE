"use client";

import { Eye, Filter, Search, FileX2, Star } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";

import {
  mockStores,
  type StoreCategoryType,
  type StoreVerificationStatus,
  type StoreOperationalStatus,
} from "@/lib/admin-mock-data";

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
    case "ACTIVE": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "PAUSED": return "bg-amber-100 text-amber-700 border-amber-200";
    case "CLOSED": return "bg-gray-100 text-gray-600 border-gray-200";
    case "SUSPENDED": return "bg-red-100 text-red-700 border-red-200";
    case "DRAFT": return "bg-gray-100 text-gray-500 border-gray-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function categoryColor(category: string) {
  switch (category) {
    case "BAKERY": return "bg-pink-100 text-pink-700 border-pink-200";
    case "RESTAURANT": return "bg-orange-100 text-orange-700 border-orange-200";
    case "CAFE": return "bg-amber-100 text-amber-800 border-amber-200";
    case "GROCERY": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "CONVENIENCE": return "bg-blue-100 text-blue-700 border-blue-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

type VerificationTab = "ALL" | StoreVerificationStatus;

const verificationTabs: { key: VerificationTab; label: string }[] = [
  { key: "ALL", label: "Tất cả" },
  { key: "PENDING", label: "Chờ duyệt" },
  { key: "VERIFIED", label: "Đã duyệt" },
  { key: "REJECTED", label: "Bị từ chối" },
  { key: "CHANGES_REQUESTED", label: "Yêu cầu sửa" },
];

export function AdminStoresListV2() {
  const [activeTab, setActiveTab] = useState<VerificationTab>("ALL");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<StoreCategoryType | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<StoreOperationalStatus | "ALL">("ALL");

  const filtered = useMemo(() => {
    return mockStores.filter((s) => {
      const matchTab = activeTab === "ALL" || s.verificationStatus === activeTab;
      const matchSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.slug.toLowerCase().includes(search.toLowerCase()) ||
        s.address.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === "ALL" || s.category === categoryFilter;
      const matchStatus = statusFilter === "ALL" || s.status === statusFilter;
      return matchTab && matchSearch && matchCategory && matchStatus;
    });
  }, [activeTab, search, categoryFilter, statusFilter]);

  const statCounts = useMemo(() => ({
    PENDING: mockStores.filter((s) => s.verificationStatus === "PENDING").length,
    VERIFIED: mockStores.filter((s) => s.verificationStatus === "VERIFIED").length,
    REJECTED: mockStores.filter((s) => s.verificationStatus === "REJECTED").length,
    CHANGES_REQUESTED: mockStores.filter((s) => s.verificationStatus === "CHANGES_REQUESTED").length,
  }), []);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#171815]">Danh Sách Cửa Hàng</h1>
        <p className="mt-1 text-sm text-[#687063]">
          Quản lý và xác minh cửa hàng trên nền tảng
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-[#e1e0d8] bg-white p-1">
        {verificationTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all
              ${activeTab === tab.key
                ? "bg-[#1A5C3A] text-white shadow-sm"
                : "text-[#687063] hover:bg-[#f0efe8] hover:text-[#171815]"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats banner */}
      <div className="flex flex-wrap gap-3">
        <StatChip label="Chờ duyệt" value={statCounts.PENDING} accent="amber" />
        <StatChip label="Đã duyệt" value={statCounts.VERIFIED} accent="emerald" />
        <StatChip label="Từ chối" value={statCounts.REJECTED} accent="red" />
        <StatChip label="Yêu cầu sửa" value={statCounts.CHANGES_REQUESTED} accent="orange" />
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-[#e1e0d8] bg-white p-4">
        <div className="min-w-[220px] flex-1">
          <label className="mb-1 block text-xs font-medium text-[#687063]">Tìm kiếm</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca396]" />
            <input
              type="text"
              placeholder="Tên cửa hàng, slug, địa chỉ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Danh mục</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as StoreCategoryType | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="BAKERY">Bakery</option>
            <option value="RESTAURANT">Restaurant</option>
            <option value="CAFE">Cafe</option>
            <option value="GROCERY">Grocery</option>
            <option value="CONVENIENCE">Convenience</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Trạng thái vận hành</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StoreOperationalStatus | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="DRAFT">Draft</option>
            <option value="ACTIVE">Active</option>
            <option value="PAUSED">Paused</option>
            <option value="CLOSED">Closed</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
        </div>
        <button className="flex h-9 items-center gap-1.5 rounded-lg bg-[#1A5C3A] px-4 text-sm font-medium text-white transition-colors hover:bg-[#164e32]">
          <Filter className="size-3.5" />
          Lọc
        </button>
      </div>

      {/* Data table */}
      <div className="overflow-hidden rounded-xl border border-[#e1e0d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0efe8] text-xs font-medium uppercase tracking-wider text-[#9ca396]">
                <th className="px-5 py-3">Cửa hàng</th>
                <th className="px-5 py-3">Danh mục</th>
                <th className="px-5 py-3">Địa chỉ</th>
                <th className="px-5 py-3">Merchant</th>
                <th className="px-5 py-3">Vận hành</th>
                <th className="px-5 py-3">Xét duyệt</th>
                <th className="px-5 py-3">Rating</th>
                <th className="px-5 py-3">Ngày tạo</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0efe8]">
              {filtered.map((s) => (
                <tr
                  key={s.id}
                  className={`transition-colors hover:bg-[#f9faf7] ${
                    s.verificationStatus === "PENDING" ? "border-l-2 border-l-amber-400" : ""
                  }`}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="size-9 shrink-0 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${s.storefrontImageUrl})` }}
                      />
                      <div>
                        <p className="text-sm font-medium text-[#171815]">{s.name}</p>
                        <p className="text-xs text-[#9ca396]">{s.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${categoryColor(s.category)}`}>
                      {s.category}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-[#687063]">
                    {s.district}, {s.city}
                  </td>
                  <td className="max-w-[160px] truncate px-5 py-3 text-xs text-[#1A5C3A]">
                    {s.merchantName}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${operationalColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${verificationColor(s.verificationStatus)}`}>
                      {s.verificationStatus}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {s.avgRating > 0 ? (
                      <div className="flex items-center gap-1 text-xs text-[#687063]">
                        <Star className="size-3 fill-amber-400 text-amber-400" />
                        {s.avgRating.toFixed(1)}
                        <span className="text-[#9ca396]">({s.totalRatings})</span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#c4c3bb]">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">
                    {new Date(s.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-5 py-3">
                    <Link href={`/admin/stores/${s.id}`}>
                      <button className="flex items-center gap-1 rounded-lg border border-[#e1e0d8] px-3 py-1.5 text-xs font-medium text-[#1A5C3A] transition-all hover:border-[#1A5C3A] hover:bg-[#1A5C3A]/5">
                        <Eye className="size-3" />
                        Xem
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <FileX2 className="size-12 text-[#d9d8d0]" />
            <p className="mt-3 text-sm font-medium text-[#687063]">
              Không tìm thấy cửa hàng nào
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatChip({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "amber" | "emerald" | "red" | "orange";
}) {
  const classes = {
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    red: "bg-red-50 text-red-700 border-red-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
  };
  return (
    <div className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${classes[accent]}`}>
      <span className="font-bold">{value}</span>
      {label}
    </div>
  );
}
