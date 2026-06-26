"use client";

import { Eye, Filter, Search, FileX2 } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";

import {
  mockMerchants,
  type MerchantLegalType,
  type MerchantReviewStatus,
} from "@/lib/admin-mock-data";

function statusColor(status: string) {
  switch (status) {
    case "DRAFT": return "bg-gray-100 text-gray-600 border-gray-200";
    case "PENDING_REVIEW": return "bg-amber-100 text-amber-700 border-amber-200";
    case "CHANGES_REQUESTED": return "bg-orange-100 text-orange-700 border-orange-200";
    case "APPROVED": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "REJECTED": return "bg-red-100 text-red-700 border-red-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function legalTypeLabel(type: string) {
  switch (type) {
    case "INDIVIDUAL": return "Cá nhân";
    case "HOUSEHOLD_BUSINESS": return "Hộ kinh doanh";
    case "COMPANY": return "Công ty";
    case "COMPANY_BRANCH": return "Chi nhánh";
    default: return type;
  }
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function AdminMerchantList() {
  const [search, setSearch] = useState("");
  const [legalType, setLegalType] = useState<MerchantLegalType | "ALL">("ALL");
  const [reviewStatus, setReviewStatus] = useState<MerchantReviewStatus | "ALL">("ALL");

  const filtered = useMemo(() => {
    return mockMerchants.filter((m) => {
      const matchSearch =
        !search ||
        m.legalName.toLowerCase().includes(search.toLowerCase()) ||
        m.representativeEmail.toLowerCase().includes(search.toLowerCase()) ||
        m.taxCode.includes(search);
      const matchType = legalType === "ALL" || m.legalType === legalType;
      const matchStatus = reviewStatus === "ALL" || m.reviewStatus === reviewStatus;
      return matchSearch && matchType && matchStatus;
    });
  }, [search, legalType, reviewStatus]);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#171815]">Danh Sách Merchant</h1>
        <p className="mt-1 text-sm text-[#687063]">
          Quản lý và duyệt hồ sơ kinh doanh của merchant
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-[#e1e0d8] bg-white p-4">
        <div className="min-w-[240px] flex-1">
          <label className="mb-1 block text-xs font-medium text-[#687063]">Tìm kiếm</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca396]" />
            <input
              type="text"
              placeholder="Tên merchant, email, mã số thuế..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Loại hình</label>
          <select
            value={legalType}
            onChange={(e) => setLegalType(e.target.value as MerchantLegalType | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="INDIVIDUAL">Cá nhân</option>
            <option value="HOUSEHOLD_BUSINESS">Hộ kinh doanh</option>
            <option value="COMPANY">Công ty</option>
            <option value="COMPANY_BRANCH">Chi nhánh</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Trạng thái duyệt</label>
          <select
            value={reviewStatus}
            onChange={(e) => setReviewStatus(e.target.value as MerchantReviewStatus | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="DRAFT">Draft</option>
            <option value="PENDING_REVIEW">Chờ duyệt</option>
            <option value="CHANGES_REQUESTED">Yêu cầu chỉnh sửa</option>
            <option value="APPROVED">Đã duyệt</option>
            <option value="REJECTED">Từ chối</option>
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
                <th className="px-5 py-3">ID</th>
                <th className="px-5 py-3">Tên pháp lý</th>
                <th className="px-5 py-3">Loại hình</th>
                <th className="px-5 py-3">Người đại diện</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">MST</th>
                <th className="px-5 py-3">Trạng thái</th>
                <th className="px-5 py-3">Ngày nộp</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0efe8]">
              {filtered.map((m) => (
                <tr key={m.id} className="transition-colors hover:bg-[#f9faf7]">
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-[#9ca396]">
                    {m.id}
                  </td>
                  <td className="max-w-[220px] truncate px-5 py-3 font-medium text-[#171815]">
                    {m.legalName}
                  </td>
                  <td className="px-5 py-3">
                    <span className="rounded border border-[#e1e0d8] bg-[#f0efe8] px-2 py-0.5 text-[10px] font-medium uppercase text-[#687063]">
                      {legalTypeLabel(m.legalType)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-[#171815]">
                    {m.representativeFullName}
                  </td>
                  <td className="px-5 py-3 text-[#687063]">{m.representativeEmail}</td>
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-[#687063]">
                    {m.taxCode}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusColor(m.reviewStatus)}`}
                    >
                      {m.reviewStatus.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">
                    {formatDate(m.submittedAt)}
                  </td>
                  <td className="px-5 py-3">
                    <Link href={`/admin/merchants/${m.id}`}>
                      <button className="flex items-center gap-1 rounded-lg border border-[#e1e0d8] px-3 py-1.5 text-xs font-medium text-[#1A5C3A] transition-all hover:border-[#1A5C3A] hover:bg-[#1A5C3A]/5">
                        <Eye className="size-3" />
                        Xem hồ sơ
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
              Chưa có merchant nào phù hợp
            </p>
            <p className="mt-1 text-xs text-[#9ca396]">
              Thử thay đổi bộ lọc để tìm kết quả khác
            </p>
          </div>
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#f0efe8] px-5 py-3">
            <p className="text-xs text-[#9ca396]">
              Hiển thị 1–{filtered.length} / {filtered.length} kết quả
            </p>
            <div className="flex items-center gap-1">
              <button className="rounded-lg border border-[#e1e0d8] px-3 py-1.5 text-xs text-[#687063] transition-colors hover:bg-[#f0efe8]">
                ← Trước
              </button>
              <button className="rounded-lg bg-[#1A5C3A] px-3 py-1.5 text-xs font-medium text-white">
                1
              </button>
              <button className="rounded-lg border border-[#e1e0d8] px-3 py-1.5 text-xs text-[#687063] transition-colors hover:bg-[#f0efe8]">
                Sau →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
