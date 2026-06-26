"use client";

import {
  Search,
  Filter,
  Eye,
  UserX,
  FileX2,
  Ban,
} from "lucide-react";
import { useState, useMemo } from "react";

import {
  mockStaff,
  type StaffRole,
  type StaffStatus,
} from "@/lib/admin-mock-data";

function roleColor(role: string) {
  switch (role) {
    case "MANAGER": return "bg-[#1A5C3A]/10 text-[#1A5C3A] border-[#1A5C3A]/20";
    case "STAFF": return "bg-gray-100 text-gray-600 border-gray-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function statusColor(status: string) {
  switch (status) {
    case "ACTIVE": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "SUSPENDED": return "bg-amber-100 text-amber-700 border-amber-200";
    case "TERMINATED": return "bg-red-100 text-red-700 border-red-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function AdminStaff() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<StaffRole | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<StaffStatus | "ALL">("ALL");
  const [storeFilter, setStoreFilter] = useState("ALL");

  const storeNames = useMemo(() => {
    const names = new Set(mockStaff.map((s) => s.storeName));
    return Array.from(names);
  }, []);

  const filtered = useMemo(() => {
    return mockStaff.filter((s) => {
      const matchSearch =
        !search ||
        s.fullName.toLowerCase().includes(search.toLowerCase()) ||
        s.username.toLowerCase().includes(search.toLowerCase()) ||
        s.storeName.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "ALL" || s.role === roleFilter;
      const matchStatus = statusFilter === "ALL" || s.status === statusFilter;
      const matchStore = storeFilter === "ALL" || s.storeName === storeFilter;
      return matchSearch && matchRole && matchStatus && matchStore;
    });
  }, [search, roleFilter, statusFilter, storeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#171815]">Staff Cửa Hàng</h1>
        <p className="mt-1 text-sm text-[#687063]">
          Quản lý nhân viên và quản lý cửa hàng trên toàn hệ thống
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-[#e1e0d8] bg-white p-4">
        <div className="min-w-[220px] flex-1">
          <label className="mb-1 block text-xs font-medium text-[#687063]">Tìm kiếm</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca396]" />
            <input
              type="text"
              placeholder="Tên, username, cửa hàng..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-10 pr-4 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Cửa hàng</label>
          <select
            value={storeFilter}
            onChange={(e) => setStoreFilter(e.target.value)}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            {storeNames.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Role</label>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as StaffRole | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="MANAGER">Manager</option>
            <option value="STAFF">Staff</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Trạng thái</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StaffStatus | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
            <option value="TERMINATED">Terminated</option>
          </select>
        </div>
        <button className="flex h-9 items-center gap-1.5 rounded-lg bg-[#1A5C3A] px-4 text-sm font-medium text-white hover:bg-[#164e32]">
          <Filter className="size-3.5" />
          Lọc
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[#e1e0d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0efe8] text-xs font-medium uppercase tracking-wider text-[#9ca396]">
                <th className="px-5 py-3">Họ tên</th>
                <th className="px-5 py-3">SĐT</th>
                <th className="px-5 py-3">Cửa hàng</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Trạng thái</th>
                <th className="px-5 py-3">Đổi MK</th>
                <th className="px-5 py-3">Ngày tham gia</th>
                <th className="px-5 py-3">Người tạo</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0efe8]">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-[#f9faf7]">
                  <td className="px-5 py-3">
                    <p className="text-sm font-medium text-[#171815]">{s.fullName}</p>
                    <p className="text-xs text-[#9ca396]">{s.username}</p>
                  </td>
                  <td className="px-5 py-3 text-[#687063]">{s.phone}</td>
                  <td className="max-w-[160px] truncate px-5 py-3 text-xs text-[#1A5C3A]">
                    {s.storeName}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${roleColor(s.role)}`}>
                      {s.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {s.mustChangePassword ? (
                      <span className="rounded border border-amber-200 bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs text-[#c4c3bb]">No</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">{formatDate(s.joinedAt)}</td>
                  <td className="px-5 py-3 text-xs text-[#687063]">{s.createdBy}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button className="rounded-lg border border-[#e1e0d8] px-2.5 py-1 text-xs font-medium text-[#1A5C3A] hover:border-[#1A5C3A] hover:bg-[#1A5C3A]/5">
                        <Eye className="inline size-3" /> Xem
                      </button>
                      {s.status === "ACTIVE" && (
                        <button className="rounded-lg border border-amber-200 px-2.5 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50">
                          <Ban className="inline size-3" /> Đình chỉ
                        </button>
                      )}
                      {s.status !== "TERMINATED" && (
                        <button className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50">
                          <UserX className="inline size-3" /> Kết thúc
                        </button>
                      )}
                    </div>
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
              Không tìm thấy staff phù hợp
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
