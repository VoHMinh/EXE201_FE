"use client";

import {
  Search,
  Filter,
  Eye,
  Lock,
  Unlock,
  X,
  Users,
  ShieldCheck,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useState, useMemo } from "react";

import {
  mockUsers,
  type UserAccountStatus,
  type UserAuthProvider,
  type UserAccountType,
} from "@/lib/admin-mock-data";

function accountStatusColor(status: string) {
  switch (status) {
    case "ACTIVE": return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "INACTIVE": return "bg-gray-100 text-gray-600 border-gray-200";
    case "BANNED": return "bg-red-100 text-red-700 border-red-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function authProviderColor(provider: string) {
  switch (provider) {
    case "GOOGLE": return "bg-blue-100 text-blue-700 border-blue-200";
    case "ZALO": return "bg-teal-100 text-teal-700 border-teal-200";
    case "LOCAL": return "bg-gray-100 text-gray-600 border-gray-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function accountTypeColor(type: string) {
  switch (type) {
    case "PLATFORM": return "bg-indigo-100 text-indigo-700 border-indigo-200";
    case "STORE_MEMBER": return "bg-teal-100 text-teal-700 border-teal-200";
    default: return "bg-gray-100 text-gray-600 border-gray-200";
  }
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

type UserTab = "ALL" | "CUSTOMER" | "MERCHANT_OWNER" | "STAFF";

const userTabs: { key: UserTab; label: string }[] = [
  { key: "ALL", label: "Tất cả" },
  { key: "CUSTOMER", label: "Khách hàng" },
  { key: "MERCHANT_OWNER", label: "Merchant Owner" },
  { key: "STAFF", label: "Staff cửa hàng" },
];

export function AdminUsers() {
  const [tab, setTab] = useState<UserTab>("ALL");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserAccountStatus | "ALL">("ALL");
  const [providerFilter, setProviderFilter] = useState<UserAuthProvider | "ALL">("ALL");
  const [detailUser, setDetailUser] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return mockUsers.filter((u) => {
      const matchTab =
        tab === "ALL" ||
        (tab === "CUSTOMER" && u.roles.includes("CUSTOMER")) ||
        (tab === "MERCHANT_OWNER" && u.roles.includes("MERCHANT_OWNER")) ||
        (tab === "STAFF" && (u.roles.includes("STAFF") || u.roles.includes("MANAGER")));
      const matchSearch =
        !search ||
        u.fullName.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.phone.includes(search);
      const matchStatus = statusFilter === "ALL" || u.status === statusFilter;
      const matchProvider = providerFilter === "ALL" || u.authProvider === providerFilter;
      return matchTab && matchSearch && matchStatus && matchProvider;
    });
  }, [tab, search, statusFilter, providerFilter]);

  const selectedUser = detailUser ? mockUsers.find((u) => u.id === detailUser) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#171815]">Quản Lý Người Dùng</h1>
        <p className="mt-1 text-sm text-[#687063]">Quản lý tất cả người dùng trên nền tảng</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-[#e1e0d8] bg-white p-1">
        {userTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all ${tab === t.key ? "bg-[#1A5C3A] text-white shadow-sm" : "text-[#687063] hover:bg-[#f0efe8]"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-[#e1e0d8] bg-white p-4">
        <div className="min-w-[220px] flex-1">
          <label className="mb-1 block text-xs font-medium text-[#687063]">Tìm kiếm</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca396]" />
            <input
              type="text"
              placeholder="Tên, email, số điện thoại..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-10 pr-4 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Trạng thái</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as UserAccountStatus | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="BANNED">Banned</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#687063]">Phương thức</label>
          <select
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value as UserAuthProvider | "ALL")}
            className="h-9 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] px-3 text-sm outline-none focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          >
            <option value="ALL">Tất cả</option>
            <option value="LOCAL">Local</option>
            <option value="GOOGLE">Google</option>
            <option value="ZALO">Zalo</option>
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
                <th className="px-5 py-3">Người dùng</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">SĐT</th>
                <th className="px-5 py-3">Loại TK</th>
                <th className="px-5 py-3">Phương thức</th>
                <th className="px-5 py-3">Trạng thái</th>
                <th className="px-5 py-3">Đăng nhập cuối</th>
                <th className="px-5 py-3">Ngày tạo</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0efe8]">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-[#f9faf7]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-[#1A5C3A]/10 text-xs font-semibold text-[#1A5C3A]">
                        {u.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#171815]">{u.fullName}</p>
                        <p className="text-xs text-[#9ca396]">{u.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-sm text-[#687063]">
                      {u.email}
                      {u.emailVerified ? (
                        <CheckCircle className="size-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="size-3.5 text-red-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-sm text-[#687063]">
                      {u.phone}
                      {u.phoneVerified ? (
                        <CheckCircle className="size-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="size-3.5 text-red-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${accountTypeColor(u.accountType)}`}>
                      {u.accountType}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${authProviderColor(u.authProvider)}`}>
                      {u.authProvider}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${accountStatusColor(u.status)}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">{formatDate(u.lastLoginAt)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-[#9ca396]">{formatDate(u.createdAt)}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setDetailUser(u.id)}
                        className="rounded-lg border border-[#e1e0d8] px-2.5 py-1 text-xs font-medium text-[#1A5C3A] hover:border-[#1A5C3A] hover:bg-[#1A5C3A]/5"
                      >
                        Xem
                      </button>
                      {u.status === "ACTIVE" ? (
                        <button className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50">
                          <Lock className="inline size-3" /> Khoá
                        </button>
                      ) : (
                        <button className="rounded-lg border border-emerald-200 px-2.5 py-1 text-xs font-medium text-emerald-600 hover:bg-emerald-50">
                          <Unlock className="inline size-3" /> Mở
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User detail slide panel */}
      {selectedUser && (
        <>
          <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setDetailUser(null)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-[#e1e0d8] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f0efe8] bg-white px-6 py-4">
              <h3 className="text-lg font-semibold text-[#171815]">Chi Tiết Người Dùng</h3>
              <button onClick={() => setDetailUser(null)} className="rounded-lg p-1 text-[#9ca396] hover:bg-[#f0efe8]">
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-5 p-6">
              {/* Profile */}
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-full bg-[#1A5C3A] text-xl font-bold text-white">
                  {selectedUser.fullName.charAt(0)}
                </div>
                <div>
                  <p className="text-lg font-semibold text-[#171815]">{selectedUser.fullName}</p>
                  <p className="text-sm text-[#687063]">@{selectedUser.username}</p>
                </div>
              </div>

              <div className="grid gap-px rounded-lg border border-[#f0efe8] bg-[#f0efe8]">
                <PanelCell label="Email" value={selectedUser.email} verified={selectedUser.emailVerified} />
                <PanelCell label="Số điện thoại" value={selectedUser.phone} verified={selectedUser.phoneVerified} />
                <PanelCell label="Loại tài khoản" value={selectedUser.accountType} />
                <PanelCell label="Phương thức đăng ký" value={selectedUser.authProvider} />
                <PanelCell label="Trạng thái" value={selectedUser.status} />
                <PanelCell label="Ngày tạo" value={formatDate(selectedUser.createdAt)} />
                <PanelCell label="Đăng nhập cuối" value={formatDate(selectedUser.lastLoginAt)} />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#9ca396]">Roles</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedUser.roles.map((r) => (
                    <span key={r} className="rounded-full border border-[#e1e0d8] bg-[#f0efe8] px-2.5 py-0.5 text-xs font-medium text-[#687063]">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                {selectedUser.status === "ACTIVE" ? (
                  <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-300 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50">
                    <Lock className="size-4" />
                    Khoá tài khoản
                  </button>
                ) : (
                  <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1A5C3A] py-2.5 text-sm font-medium text-white hover:bg-[#164e32]">
                    <Unlock className="size-4" />
                    Mở khoá
                  </button>
                )}
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#e1e0d8] py-2.5 text-sm font-medium text-[#687063] hover:bg-[#f0efe8]">
                  <ShieldCheck className="size-4" />
                  Reset mật khẩu
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function PanelCell({ label, value, verified }: { label: string; value: string; verified?: boolean }) {
  return (
    <div className="bg-white px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-[#9ca396]">{label}</p>
      <p className="mt-0.5 flex items-center gap-1 text-sm text-[#171815]">
        {value}
        {verified !== undefined && (
          verified ? <CheckCircle className="size-3.5 text-emerald-500" /> : <XCircle className="size-3.5 text-red-400" />
        )}
      </p>
    </div>
  );
}
