"use client";

import { Bell, Search } from "lucide-react";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e8e7e0] bg-white/80 px-5 backdrop-blur-md">
      {/* Left: search */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#9ca396]" />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="h-8 w-60 rounded-lg border border-[#e1e0d8] bg-[#FAFAF8] pl-9 pr-3 text-sm text-[#171815] placeholder:text-[#9ca396] outline-none transition-colors focus:border-[#1A5C3A]/40 focus:ring-2 focus:ring-[#1A5C3A]/10"
          />
        </div>
      </div>

      {/* Right: notification + avatar */}
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-1.5 text-[#687063] transition-colors hover:bg-[#f0efe8] hover:text-[#171815]">
          <Bell className="size-4" />
          <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            3
          </span>
        </button>

        <div className="h-5 w-px bg-[#e1e0d8]" />

        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-full bg-[#1A5C3A] text-xs font-semibold text-white">
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[#171815]">Admin</p>
            <p className="text-xs text-[#687063]">admin@lastbite.vn</p>
          </div>
        </div>
      </div>
    </header>
  );
}
