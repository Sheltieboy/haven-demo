"use client";

import { useState } from "react";
import { Menu, Bell, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ALERTS, CURRENT_USER } from "@/data/seed";
import { cn, initials } from "@/lib/utils";

const URGENT_ALERTS = ALERTS.filter((a) => !a.is_dismissed && a.severity === "urgent");
const ALL_ALERTS = ALERTS.filter((a) => !a.is_dismissed);

interface TopBarProps {
  title: string;
  subtitle?: string;
  onMobileMenuToggle: () => void;
}

export function TopBar({ title, subtitle, onMobileMenuToggle }: TopBarProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 haven-glass border-b border-stone-200/80">
      <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
        {/* Mobile menu button */}
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-lg text-charcoal-500 hover:bg-stone-100 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Page title */}
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-semibold text-charcoal-800 truncate">{title}</h1>
          {subtitle && <p className="text-xs text-charcoal-400 truncate">{subtitle}</p>}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-lg text-charcoal-500 hover:bg-stone-100 transition-colors"
            >
              <Bell className="h-4 w-4" />
              {URGENT_ALERTS.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border border-white" />
              )}
            </button>

            <AnimatePresence>
              {notificationsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotificationsOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-xl border border-stone-200 bg-white shadow-haven-lg z-50 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
                      <div>
                        <p className="text-sm font-semibold text-charcoal-800">Alerts</p>
                        <p className="text-xs text-charcoal-400">{ALL_ALERTS.length} active</p>
                      </div>
                      <button
                        onClick={() => setNotificationsOpen(false)}
                        className="p-1 rounded-lg text-charcoal-400 hover:bg-stone-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-stone-100">
                      {ALL_ALERTS.map((alert) => (
                        <div key={alert.id} className="px-4 py-3 hover:bg-stone-50 transition-colors">
                          <div className="flex items-start gap-2.5">
                            <span
                              className={cn(
                                "mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                                alert.severity === "urgent" ? "bg-red-500" :
                                alert.severity === "warning" ? "bg-amber-500" :
                                alert.severity === "ok" ? "bg-emerald-500" : "bg-blue-500"
                              )}
                            />
                            <div>
                              <p className="text-xs font-medium text-charcoal-700 leading-relaxed">{alert.title}</p>
                              <p className="text-xs text-charcoal-400 mt-0.5 leading-relaxed">{alert.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User avatar */}
          <div className="ml-1 h-8 w-8 rounded-full bg-navy-700 border border-navy-600 flex items-center justify-center cursor-pointer">
            <span className="text-xs font-semibold text-ivory-200">
              {initials(CURRENT_USER.full_name)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
