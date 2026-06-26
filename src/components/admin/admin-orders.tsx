"use client";

import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  X,
  ImageIcon,
  ShoppingCart,
  ReceiptText,
} from "lucide-react";
import { useState, useMemo } from "react";

import { mockOrders, mockRefunds, type OrderStatus, type RefundStatus } from "@/lib/admin-mock-data";

function orderStatusColor(status: string) {
  switch (status) {
    case "PENDING": return "bg-amber-100 text-amber-700 border-amber-200";
    case "CONFIRMED": return "bg-blue-100 text-blue-700 border-blue-200";
    case "COMPLETED": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "CANCELLED": return "bg-gray-100 text-gray-600 border-gray-200";
    case "REFUNDED": return "bg-purple-100 text-purple-700 border-purple-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function refundStatusColor(status: string) {
  switch (status) {
    case "PENDING": return "bg-amber-100 text-amber-700 border-amber-200";
    case "APPROVED": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "REJECTED": return "bg-red-100 text-red-700 border-red-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function formatVND(amount: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

type Tab = "orders" | "refunds";

export function AdminOrders() {
  const [tab, setTab] = useState<Tab>("orders");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [refundPanel, setRefundPanel] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    return mockOrders.filter((o) => {
      const matchSearch =
        !orderSearch ||
        o.orderCode.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.storeName.toLowerCase().includes(orderSearch.toLowerCase());
      const matchStatus = orderStatusFilter === "ALL" || o.status === orderStatusFilter;
      return matchSearch && matchStatus;
    });
  }, [orderSearch, orderStatusFilter]);

  const refundCounts = useMemo(() => ({
    PENDING: mockRefunds.filter((r) => r.status === "PENDING").length,
    APPROVED: mockRefunds.filter((r) => r.status === "APPROVED").length,
    REJECTED: mockRefunds.filter((r) => r.status === "REJECTED").length,
  }), []);

  const selectedRefund = refundPanel ? mockRefunds.find((r) => r.id === refundPanel) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#171815]">Orders & Refunds</h1>
        <p className="mt-1 text-sm text-[#687063]">Quản lý đơn hàng và yêu cầu hoàn tiền</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 rounded-xl border border-[#e1e0d8] bg-white p-1">
        <button
          onClick={() => setTab("orders")}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${tab === "orders" ? "bg-[#1A5C3A] text-white shadow-sm" : "text-[#687063] hover:bg-[#f0efe8]"}`}
        >
          <ShoppingCart className="size-4" />
          Tất Cả Đơn Hàng
        </button>
        <button
          onClick={() => setTab("refunds")}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${tab === "refunds" ? "bg-[#1A5C3A] text-white shadow-sm" : "text-[#687063] hover:bg-[#f0efe8]"}`}
        >
          <ReceiptText className="size-4" />
          Yêu Cầu Hoàn Tiền
          {refundCounts.PENDING > 0 && (
            <span className="ml-1 rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
              {refundCounts.PENDING}
            </span>
          )}
        </button>
      </div>

      {/* ─── Tab: Orders ─── */}
      {tab === "orders" && (
        <>
          <div className="flex flex-wrap items-end gap-3 rounded-xl border border-[#e1e0d8] bg-white p-4">
            <div className="min-w-[240px] flex-1">
              <label className="mb-1 block text-xs font-medium text-[#687063]">Tìm kiếm</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca396]" />
                <input
                  type="text"
                  placeholder="Mã đơn, tên khách, tên cửa hàng..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-10 pr-4 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#687063]">Trạng thái</label>
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value as OrderStatus | "ALL")}
                className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
              >
                <option value="ALL">Tất cả</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="REFUNDED">Refunded</option>
              </select>
            </div>
            <button className="flex h-9 items-center gap-1.5 rounded-lg bg-[#1A5C3A] px-4 text-sm font-medium text-white hover:bg-[#164e32]">
              <Filter className="size-3.5" />
              Lọc
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e1e0d8] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f0efe8] text-xs font-medium uppercase tracking-wider text-[#9ca396]">
                    <th className="px-5 py-3">Mã đơn</th>
                    <th className="px-5 py-3">Khách hàng</th>
                    <th className="px-5 py-3">Cửa hàng</th>
                    <th className="px-5 py-3">Túi</th>
                    <th className="px-5 py-3 text-right">Giá bán</th>
                    <th className="px-5 py-3">Trạng thái</th>
                    <th className="px-5 py-3">Thanh toán</th>
                    <th className="px-5 py-3">Pickup</th>
                    <th className="px-5 py-3">Ngày đặt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0efe8]">
                  {filteredOrders.map((o) => (
                    <tr key={o.id} className="hover:bg-[#f9faf7]">
                      <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-[#687063]">{o.orderCode}</td>
                      <td className="px-5 py-3">
                        <p className="text-sm text-[#171815]">{o.customerName}</p>
                        <p className="text-xs text-[#9ca396]">{o.customerPhone}</p>
                      </td>
                      <td className="px-5 py-3 text-[#687063]">{o.storeName}</td>
                      <td className="max-w-[140px] truncate px-5 py-3 text-[#687063]">{o.bagName}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-right font-medium text-[#171815]">{formatVND(o.salePrice)}</td>
                      <td className="px-5 py-3">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${orderStatusColor(o.status)}`}>{o.status}</span>
                      </td>
                      <td className="px-5 py-3 text-xs text-[#687063]">{o.paymentMethod}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-xs text-[#687063]">{o.pickupWindow}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">{formatDate(o.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ─── Tab: Refunds ─── */}
      {tab === "refunds" && (
        <>
          <div className="flex flex-wrap gap-3">
            <StatChip label="Đang chờ xử lý" value={refundCounts.PENDING} accent="amber" />
            <StatChip label="Đã hoàn tiền" value={refundCounts.APPROVED} accent="emerald" />
            <StatChip label="Đã từ chối" value={refundCounts.REJECTED} accent="red" />
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e1e0d8] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f0efe8] text-xs font-medium uppercase tracking-wider text-[#9ca396]">
                    <th className="px-5 py-3">Mã YC</th>
                    <th className="px-5 py-3">Mã đơn</th>
                    <th className="px-5 py-3">Khách hàng</th>
                    <th className="px-5 py-3">Cửa hàng</th>
                    <th className="px-5 py-3 text-right">Số tiền</th>
                    <th className="px-5 py-3">Lý do</th>
                    <th className="px-5 py-3">Trạng thái</th>
                    <th className="px-5 py-3">Ngày</th>
                    <th className="px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0efe8]">
                  {mockRefunds.map((r) => (
                    <tr key={r.id} className="hover:bg-[#f9faf7]">
                      <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-[#687063]">{r.refundCode}</td>
                      <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-[#1A5C3A]">{r.orderCode}</td>
                      <td className="px-5 py-3 text-[#171815]">{r.customerName}</td>
                      <td className="px-5 py-3 text-[#687063]">{r.storeName}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-right font-medium text-[#171815]">{formatVND(r.amount)}</td>
                      <td className="max-w-[180px] truncate px-5 py-3 text-xs text-[#687063]" title={r.reason}>{r.reason}</td>
                      <td className="px-5 py-3">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${refundStatusColor(r.status)}`}>{r.status}</span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">{formatDate(r.createdAt)}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setRefundPanel(r.id)}
                            className="rounded-lg border border-[#e1e0d8] p-1.5 text-[#687063] hover:border-[#1A5C3A] hover:text-[#1A5C3A]"
                          >
                            <Eye className="size-3.5" />
                          </button>
                          {r.status === "PENDING" && (
                            <>
                              <button className="rounded-lg bg-emerald-100 p-1.5 text-emerald-700 hover:bg-emerald-200">
                                <CheckCircle className="size-3.5" />
                              </button>
                              <button className="rounded-lg bg-red-100 p-1.5 text-red-700 hover:bg-red-200">
                                <XCircle className="size-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ─── Refund Detail Side Panel ─── */}
      {selectedRefund && (
        <>
          <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setRefundPanel(null)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-[#e1e0d8] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f0efe8] bg-white px-6 py-4">
              <h3 className="text-lg font-semibold text-[#171815]">Chi Tiết Hoàn Tiền</h3>
              <button onClick={() => setRefundPanel(null)} className="rounded-lg p-1 text-[#9ca396] hover:bg-[#f0efe8]">
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-5 p-6">
              <div className="grid gap-px rounded-lg border border-[#f0efe8] bg-[#f0efe8]">
                <InfoCell label="Mã yêu cầu" value={selectedRefund.refundCode} />
                <InfoCell label="Mã đơn hàng" value={selectedRefund.orderCode} />
                <InfoCell label="Khách hàng" value={selectedRefund.customerName} />
                <InfoCell label="Cửa hàng" value={selectedRefund.storeName} />
                <InfoCell label="Số tiền hoàn" value={formatVND(selectedRefund.amount)} />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#9ca396]">Lý do</p>
                <p className="mt-1 rounded-lg border border-[#f0efe8] bg-[#f9faf7] px-4 py-3 text-sm text-[#171815]">
                  {selectedRefund.reason}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#9ca396]">Hình ảnh bằng chứng</p>
                <div className="mt-2 flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-[#e1e0d8] bg-[#f9faf7]">
                  <div className="text-center text-xs text-[#9ca396]">
                    <ImageIcon className="mx-auto size-6 text-[#d9d8d0]" />
                    <p className="mt-1">Không có hình ảnh</p>
                  </div>
                </div>
              </div>

              {selectedRefund.adminNote && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#9ca396]">Ghi chú admin</p>
                  <p className="mt-1 rounded-lg border border-[#f0efe8] bg-[#f9faf7] px-4 py-3 text-sm text-[#687063]">
                    {selectedRefund.adminNote}
                  </p>
                </div>
              )}

              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-[#9ca396]">
                  Ghi chú (Admin)
                </label>
                <textarea
                  placeholder="Thêm ghi chú..."
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
                />
              </div>

              <div className="flex gap-3">
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1A5C3A] py-2.5 text-sm font-medium text-white hover:bg-[#164e32]">
                  <CheckCircle className="size-4" />
                  Duyệt Hoàn Tiền
                </button>
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-300 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50">
                  <XCircle className="size-4" />
                  Từ Chối
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-[#9ca396]">{label}</p>
      <p className="mt-0.5 text-sm text-[#171815]">{value}</p>
    </div>
  );
}

function StatChip({ label, value, accent }: { label: string; value: number; accent: "amber" | "emerald" | "red" }) {
  const classes = {
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    red: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <div className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${classes[accent]}`}>
      <span className="font-bold">{value}</span>
      {label}
    </div>
  );
}
