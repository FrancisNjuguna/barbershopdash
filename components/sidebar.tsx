"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Calendar,
  Users,
  Scissors,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  MessageSquare,
  Star,
  Gift,
  Clock,
  ChevronLeft,
  ChevronRight,
  LogOut,
  CreditCard,
  Package,
  Zap,
  Crown,
  Headphones,
  FileBarChart,
  UserCog,
  Globe,
  ShoppingCart,
  Megaphone,
  Search,
  ChevronDown,
  GitBranch,
} from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Input } from "./ui/input"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Calendar, label: "Appointments", href: "/appointments" },
  { icon: UserCog, label: "Team", href: "/team" },
  { icon: Users, label: "Clients", href: "/clients" },
  { icon: Globe, label: "Website", href: "/website" },
  { icon: ShoppingCart, label: "POS", href: "/pos" },
  { icon: Megaphone, label: "Marketing", href: "/marketing" },
  { icon: Crown, label: "Memberships", badge: "PRO", href: "/memberships" },
  { icon: Scissors, label: "Services", href: "/services" },
  { icon: Package, label: "Inventory", href: "/inventory" },
  { icon: DollarSign, label: "Revenue", href: "/revenue" },
  { icon: CreditCard, label: "Payments", href: "/payments" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: FileBarChart, label: "Reports", href: "/reports" },
  { icon: Clock, label: "Schedule", href: "/schedule" },
  { icon: Zap, label: "Live Queue", badge: 4, href: "/queue" },
  { icon: Star, label: "Reviews", href: "/reviews" },
  { icon: Gift, label: "Loyalty", href: "/loyalty" },
  { icon: MessageSquare, label: "Messages", badge: 3, href: "/messages" },
  { icon: Bell, label: "Notifications", badge: 5, href: "/notifications" },
  { icon: Headphones, label: "Support", href: "/support" },
]

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: LogOut, label: "Log Out", href: "/logout" },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "relative flex flex-col h-full transition-all duration-300 ease-in-out",
        collapsed ? "w-[68px]" : "w-56",
      )}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-[#0a0a0a] to-[#080808]" />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-emerald-600/4" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-500/10 to-transparent" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Toggle Button - Hanging Outside */}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-5 z-20 w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 backdrop-blur-sm border border-emerald-500/30 flex items-center justify-center hover:bg-gradient-to-br hover:from-emerald-500/30 hover:to-emerald-600/30 transition-all duration-200 text-white/70 hover:text-white shadow-lg shadow-emerald-500/20"
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>

        {/* Logo */}
        <div className="flex items-center px-3 pt-4 pb-3 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Scissors className="w-4 h-4 text-white" />
            </div>
            {!collapsed && <span className="text-base font-bold text-white tracking-tight">Trimz</span>}
          </Link>
        </div>

        {/* Search Input */}
        {!collapsed && (
          <div className="px-3 py-2 border-b border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                type="text"
                placeholder=" Search for..."
                className="w-full pl-9 pr-20 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/50 h-7 text-xs"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-white/30 font-medium">
                ⌘ + F
              </span>
            </div>
          </div>
        )}

        {/* Branch Name */}
        {!collapsed && (
          <div className="px-3 py-2 border-b border-white/5">
            <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors group">
              <div className="flex items-center gap-2">
                <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-sm font-medium text-white">TRIMZ CA BRANCH</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/60 group-hover:text-white/80 transition-colors" />
            </button>
          </div>
        )}

        {/* Navigation */}
        {!collapsed && (
          <div className="px-3 py-2">
            <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider mb-2">NAVIGATION</p>
          </div>
        )}
        <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredItem(item.label)}
                onMouseLeave={() => setHoveredItem(null)}
                className={cn(
                  "w-full flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-200 group relative",
                  isActive
                    ? "bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 text-white shadow-sm shadow-emerald-500/10"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-[3px] flex items-center justify-center shrink-0 transition-colors",
                    isActive
                      ? "bg-emerald-500/20"
                      : "bg-white/5 group-hover:bg-white/10",
                  )}
                >
                  <item.icon className={cn("w-3.5 h-3.5", isActive ? "text-emerald-400" : "text-white/70")} />
                </div>
                {!collapsed && (
                  <>
                    <span className="text-xs font-medium flex-1">{item.label}</span>
                    {item.badge && (
                      <span
                        className={cn(
                          "px-1.5 py-0.5 text-[10px] font-semibold rounded",
                          typeof item.badge === "string"
                            ? "bg-emerald-500 text-white"
                            : "bg-emerald-500 text-white",
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Items */}
        <div className="py-2 px-2 border-t border-white/5 space-y-0.5">
          {bottomItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <item.icon className="w-3.5 h-3.5 shrink-0" />
              {!collapsed && <span className="text-xs font-medium">{item.label}</span>}
            </Link>
          ))}
        </div>

        {/* User Profile */}
        <div className="p-2 border-t border-white/5">
          <div className={cn("flex items-center gap-2 p-2 rounded-xl bg-white/5", collapsed && "justify-center")}>
            <div className="w-7 h-7 rounded-full overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src="/team-s-1.jpg"
                alt="Profile"
                width={28}
                height={28}
                className="w-full h-full object-cover"
              />
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">James Davis</p>
                <p className="text-[10px] text-white/40 truncate">Premium Owner</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}
