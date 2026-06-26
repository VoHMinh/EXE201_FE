"use client";

import {
  ArrowLeft,
  Building2,
  UserCircle,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  X,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useMemo } from "react";

import { mockMerchants, mockReviewHistory } from "@/lib/admin-mock-data";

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
  return new Date(dateStr).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const documentTabs = [
  { key: "business_license", label: "GIẤY PHÉP KINH DOANH" },
  { key: "identity", label: "CMND/CCCD" },
  { key: "authorization", label: "GIẤY ỦY QUYỀN" },
  { key: "food_safety", label: "CHỨNG NHẬN ATTP" },
];

export function AdminMerchantDetail() {
  const params = useParams<{ merchantId: string }>();
  const merchant = useMemo(
    () => mockMerchants.find((m) => m.id === params.merchantId),
    [params.merchantId]
  );

  const [activeDocTab, setActiveDocTab] = useState("business_license");
  const [modal, setModal] = useState<"changes" | "reject" | "approve" | null>(null);
  const [note, setNote] = useState("");

  if (!merchant) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <FileText className="size-16 text-[#d9d8d0]" />
        <p className="mt-4 text-lg font-medium text-[#687063]">
          Không tìm thấy merchant
        </p>
        <Link
          href="/admin/merchants"
          className="mt-3 text-sm font-medium text-[#1A5C3A] hover:underline"
        >
          ← Quay lại danh sách
        </Link>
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
          <Link href="/admin/merchants" className="hover:text-[#1A5C3A]">Merchants</Link>
          <ChevronRight className="size-3" />
          <span className="text-[#171815] font-medium">{merchant.legalName}</span>
        </div>

        {/* Back + title */}
        <div className="flex items-center gap-4">
          <Link
            href="/admin/merchants"
            className="flex size-9 items-center justify-center rounded-lg border border-[#e1e0d8] text-[#687063] transition-colors hover:border-[#1A5C3A] hover:text-[#1A5C3A]"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div>
            <h1 className="text-xl font-semibold text-[#171815]">
              {merchant.legalName}
            </h1>
            <span
              className={`mt-1 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusColor(merchant.reviewStatus)}`}
            >
              {merchant.reviewStatus.replace(/_/g, " ")}
            </span>
          </div>
        </div>

        {/* 2-column layout */}
        <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
          {/* Left column — info panels */}
          <div className="space-y-5">
            {/* Card 1: Business info */}
            <div className="rounded-xl border border-[#e1e0d8] bg-white">
              <div className="flex items-center gap-2 border-b border-[#f0efe8] px-5 py-4">
                <Building2 className="size-4 text-[#1A5C3A]" />
                <h2 className="text-sm font-semibold text-[#171815]">
                  Thông Tin Kinh Doanh
                </h2>
              </div>
              <div className="grid gap-px bg-[#f0efe8] sm:grid-cols-2">
                <InfoCell label="Tên pháp lý" value={merchant.legalName} />
                <InfoCell label="Loại hình" value={merchant.legalType.replace(/_/g, " ")} />
                <InfoCell label="Mã số thuế" value={merchant.taxCode} />
                <InfoCell label="Số đăng ký KD" value={merchant.registrationNumber || "Không có"} />
                <div className="sm:col-span-2">
                  <InfoCell label="Địa chỉ kinh doanh" value={merchant.businessAddress} />
                </div>
              </div>
            </div>

            {/* Card 2: Representative */}
            <div className="rounded-xl border border-[#e1e0d8] bg-white">
              <div className="flex items-center gap-2 border-b border-[#f0efe8] px-5 py-4">
                <UserCircle className="size-4 text-[#1A5C3A]" />
                <h2 className="text-sm font-semibold text-[#171815]">
                  Người Đại Diện
                </h2>
              </div>
              <div className="grid gap-px bg-[#f0efe8] sm:grid-cols-2">
                <InfoCell label="Họ tên" value={merchant.representativeFullName} />
                <InfoCell label="Số điện thoại" value={merchant.representativePhone} />
                <InfoCell label="Email" value={merchant.representativeEmail} />
                <InfoCell
                  label="Loại giấy tờ"
                  value={merchant.identityDocumentType}
                />
                <InfoCell
                  label="Số giấy tờ"
                  value={merchant.maskedIdentityDocumentNumber}
                />
              </div>
            </div>

            {/* Card 3: Review history timeline */}
            <div className="rounded-xl border border-[#e1e0d8] bg-white">
              <div className="flex items-center gap-2 border-b border-[#f0efe8] px-5 py-4">
                <Clock className="size-4 text-[#1A5C3A]" />
                <h2 className="text-sm font-semibold text-[#171815]">
                  Lịch Sử Xét Duyệt
                </h2>
              </div>
              <div className="px-5 py-4">
                <div className="space-y-0">
                  {mockReviewHistory.map((entry, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="flex size-8 items-center justify-center rounded-full bg-[#f0efe8]">
                          {statusIcon(entry.action)}
                        </div>
                        {i < mockReviewHistory.length - 1 && (
                          <div className="w-px flex-1 bg-[#e1e0d8]" />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className="text-sm font-medium text-[#171815]">
                          {entry.action}
                        </p>
                        <p className="mt-0.5 text-xs text-[#9ca396]">
                          {entry.adminName} · {formatDate(entry.date)}
                        </p>
                        {entry.note && (
                          <p className="mt-1 rounded border border-[#f0efe8] bg-[#f9faf7] px-3 py-2 text-xs text-[#687063]">
                            {entry.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column — Document viewer */}
          <div className="space-y-5">
            <div className="rounded-xl border border-[#e1e0d8] bg-white">
              <div className="flex items-center gap-2 border-b border-[#f0efe8] px-5 py-4">
                <FileText className="size-4 text-[#1A5C3A]" />
                <h2 className="text-sm font-semibold text-[#171815]">
                  Tài Liệu
                </h2>
              </div>

              {/* Doc tabs */}
              <div className="flex overflow-x-auto border-b border-[#f0efe8]">
                {documentTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveDocTab(tab.key)}
                    className={`shrink-0 border-b-2 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider transition-colors
                      ${activeDocTab === tab.key
                        ? "border-[#1A5C3A] text-[#1A5C3A]"
                        : "border-transparent text-[#9ca396] hover:text-[#687063]"
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Document preview area */}
              <div className="p-5">
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg border-2 border-dashed border-[#e1e0d8] bg-[#f9faf7]">
                  <div className="text-center">
                    <FileText className="mx-auto size-10 text-[#d9d8d0]" />
                    <p className="mt-2 text-sm text-[#9ca396]">
                      Preview tài liệu
                    </p>
                    <p className="mt-1 text-xs text-[#c4c3bb]">
                      {documentTabs.find((t) => t.key === activeDocTab)?.label}
                    </p>
                  </div>
                </div>

                {/* Per-document actions */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    PENDING REVIEW
                  </span>
                  <div className="flex gap-2">
                    <button className="rounded-lg border border-emerald-300 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50">
                      Duyệt tài liệu này
                    </button>
                    <button className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50">
                      Từ chối
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom sticky action bar */}
      <div className="sticky bottom-0 mt-6 flex items-center justify-end gap-3 rounded-xl border border-[#e1e0d8] bg-white px-6 py-4 shadow-lg">
        <button
          onClick={() => setModal("changes")}
          className="flex items-center gap-1.5 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700 transition-all hover:bg-orange-100"
        >
          <AlertCircle className="size-4" />
          Yêu Cầu Bổ Sung
        </button>
        <button
          onClick={() => setModal("reject")}
          className="flex items-center gap-1.5 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 transition-all hover:bg-red-50"
        >
          <XCircle className="size-4" />
          Từ Chối Hồ Sơ
        </button>
        <button
          onClick={() => setModal("approve")}
          className="flex items-center gap-1.5 rounded-lg bg-[#1A5C3A] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#164e32]"
        >
          <CheckCircle className="size-4" />
          Duyệt Hồ Sơ
        </button>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#e1e0d8] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#171815]">
                {modal === "approve"
                  ? "Xác nhận duyệt hồ sơ"
                  : modal === "reject"
                    ? "Từ chối hồ sơ"
                    : "Yêu cầu bổ sung"}
              </h3>
              <button
                onClick={() => { setModal(null); setNote(""); }}
                className="rounded-lg p-1 text-[#9ca396] hover:bg-[#f0efe8] hover:text-[#171815]"
              >
                <X className="size-5" />
              </button>
            </div>

            {modal === "approve" ? (
              <p className="mt-3 text-sm text-[#687063]">
                Bạn có chắc chắn muốn duyệt hồ sơ &quot;{merchant.legalName}&quot;? 
                Hành động này sẽ cho phép merchant bắt đầu hoạt động.
              </p>
            ) : (
              <div className="mt-3">
                <label className="block text-sm font-medium text-[#687063]">
                  Ghi chú cho merchant
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    modal === "reject"
                      ? "Lý do từ chối..."
                      : "Mô tả những gì cần bổ sung hoặc chỉnh sửa..."
                  }
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-4 py-3 text-sm outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
                />
              </div>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => { setModal(null); setNote(""); }}
                className="rounded-lg border border-[#e1e0d8] px-4 py-2 text-sm font-medium text-[#687063] transition-colors hover:bg-[#f0efe8]"
              >
                Hủy
              </button>
              <button
                className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
                  modal === "approve"
                    ? "bg-[#1A5C3A] hover:bg-[#164e32]"
                    : modal === "reject"
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-orange-600 hover:bg-orange-700"
                }`}
              >
                {modal === "approve" ? "Xác nhận duyệt" : modal === "reject" ? "Từ chối" : "Gửi yêu cầu"}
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
      <p className="text-[10px] font-medium uppercase tracking-wider text-[#9ca396]">
        {label}
      </p>
      <p className="mt-1 text-sm text-[#171815]">{value || "Chưa cung cấp"}</p>
    </div>
  );
}
