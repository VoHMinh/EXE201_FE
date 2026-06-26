"use client";

import {
  LayoutDashboard,
  BarChart3,
  Briefcase,
  Store,
  ShoppingCart,
  Users,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  UserCog,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Merchants", href: "/admin/merchants", icon: Briefcase },
  { label: "Stores", href: "/admin/stores", icon: Store },
  { label: "Orders & Refunds", href: "/admin/orders", icon: ShoppingCart },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Staff Cửa Hàng", href: "/admin/staff", icon: UserCog },
  { label: "Notifications", href: "/admin/analytics/notifications", icon: Bell },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/10 bg-[#1A5C3A] text-white transition-all duration-300 ${collapsed ? "w-[58px]" : "w-[206px]"}`}
    >
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-white/10 px-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/20 text-xs font-bold">
          LB
        </div>
        {!collapsed && (
          <span className="text-base font-semibold tracking-tight">LastBite</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-200
                ${active
                  ? "bg-white/20 text-white shadow-sm"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-white/10 p-2.5">
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center gap-2 rounded-lg px-2.5 py-2 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          {!collapsed && <span>Thu gọn</span>}
        </button>
      </div>
    </aside>
  );
}

