"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Home,
  FileText,
  Users,
  Plane,
  Gem,
  Lock,
  MessageSquare,
  Settings,
  LogOut,
  Bell,
  ChevronRight,
  X,
} from "lucide-react";
import { HavenLogo } from "@/components/shared/HavenLogo";
import { cn, initials } from "@/lib/utils";
import { CURRENT_USER, FAMILY_OFFICE, ALERTS } from "@/data/seed";

const NAV_ITEMS = [
  { label: "Command Centre", href: "/dashboard", icon: LayoutDashboard },
  { label: "Properties", href: "/dashboard/properties", icon: Home },
  { label: "Documents", href: "/dashboard/documents", icon: FileText },
  { label: "Staff", href: "/dashboard/staff", icon: Users },
  { label: "Travel", href: "/dashboard/travel", icon: Plane },
  { label: "Assets", href: "/dashboard/assets", icon: Gem },
  { label: "Vault", href: "/dashboard/vault", icon: Lock },
  { label: "Concierge", href: "/dashboard/concierge", icon: MessageSquare },
];

const URGENT_COUNT = ALERTS.filter(
  (a) => !a.is_dismissed && a.severity === "urgent"
).length;

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

function SidebarContent({ onMobileClose }: { onMobileClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-charcoal-900">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-charcoal-700/50">
        <HavenLogo variant="light" size="sm" />
        {onMobileClose && (
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg text-charcoal-400 hover:text-ivory-200 hover:bg-charcoal-700/50 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Family office */}
      <div className="px-5 py-4 border-b border-charcoal-700/30">
        <p className="text-xs text-charcoal-400 mb-0.5">Family Office</p>
        <p className="text-sm font-medium text-ivory-100 leading-snug">{FAMILY_OFFICE.name}</p>
        <span className="inline-flex items-center gap-1 mt-1.5 rounded-full bg-gold-500/15 border border-gold-500/20 px-2 py-0.5">
          <span className="h-1 w-1 rounded-full bg-gold-400" />
          <span className="text-xs text-gold-300 font-medium">White Glove</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="haven-label text-charcoal-500 px-2 mb-3">Navigation</p>
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            const isVault = item.href === "/dashboard/vault";

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onMobileClose}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150",
                    isActive
                      ? "bg-ivory-50/10 text-ivory-50"
                      : isVault
                      ? "text-charcoal-400 hover:bg-charcoal-700/40 hover:text-ivory-200"
                      : "text-charcoal-400 hover:bg-charcoal-700/40 hover:text-ivory-200"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 flex-shrink-0 transition-colors",
                      isActive ? "text-ivory-200" : "text-charcoal-500 group-hover:text-ivory-300"
                    )}
                    strokeWidth={isActive ? 2 : 1.5}
                  />
                  <span className="flex-1 font-medium">{item.label}</span>

                  {/* Urgent badge on Command Centre */}
                  {item.href === "/dashboard" && URGENT_COUNT > 0 && (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                      {URGENT_COUNT}
                    </span>
                  )}

                  {isActive && (
                    <ChevronRight className="h-3 w-3 text-charcoal-500" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Settings */}
        <div className="mt-6 pt-4 border-t border-charcoal-700/30">
          <Link
            href="/dashboard/settings"
            onClick={onMobileClose}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150",
              pathname === "/dashboard/settings"
                ? "bg-ivory-50/10 text-ivory-50"
                : "text-charcoal-400 hover:bg-charcoal-700/40 hover:text-ivory-200"
            )}
          >
            <Settings className="h-4 w-4 flex-shrink-0 text-charcoal-500 group-hover:text-ivory-300" strokeWidth={1.5} />
            <span className="font-medium">Settings</span>
          </Link>
        </div>
      </nav>

      {/* User */}
      <div className="border-t border-charcoal-700/40 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-navy-700 border border-navy-600 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-ivory-200">
              {initials(CURRENT_USER.full_name)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ivory-100 truncate">
              {CURRENT_USER.full_name}
            </p>
            <p className="text-xs text-charcoal-400 truncate capitalize">
              {CURRENT_USER.role.replace("_", " ")}
            </p>
          </div>
          <button className="p-1.5 rounded-lg text-charcoal-500 hover:text-charcoal-300 hover:bg-charcoal-700/40 transition-colors">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:flex-shrink-0 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-charcoal-900/60 backdrop-blur-sm lg:hidden"
              onClick={onMobileClose}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden"
            >
              <SidebarContent onMobileClose={onMobileClose} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
