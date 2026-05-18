"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Home,
  Users,
  Plane,
  AlertTriangle,
  ChevronRight,
  X,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  FileText,
  Car,
  MapPin,
  Activity,
} from "lucide-react";
import {
  ALERTS,
  PROPERTIES,
  ACTIVITY,
  CONCIERGE_NOTICES,
  CURRENT_USER,
} from "@/data/seed";
import { cn, formatRelativeDate, formatCurrency, getDaysUntil } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Alert, ActivityItem } from "@/types";

const PROPERTY_STATUS_MAP: Record<string, { severity: "ok" | "warning" | "urgent" | "neutral"; label: string }> = {
  active: { severity: "ok", label: "Active" },
  seasonal: { severity: "warning", label: "Seasonal" },
  maintenance: { severity: "urgent", label: "Maintenance" },
  vacant: { severity: "neutral", label: "Vacant" },
};

const TODAY_SCHEDULE = [
  {
    id: "s1",
    time: "10:00",
    title: "Video call with Robert Finch",
    detail: "Swiss Chalet maintenance update",
    icon: "call",
  },
  {
    id: "s2",
    time: "14:30",
    title: "Mayfair security audit briefing",
    detail: "ADT Security — annual contract review",
    icon: "home",
  },
  {
    id: "s3",
    time: "18 June",
    title: "Heathrow pickup arranged",
    detail: "Antoine Dubois · Terminal 5 · Emirates EK003",
    icon: "car",
    upcoming: true,
  },
];

const ALERT_SEVERITY_BG: Record<string, string> = {
  urgent: "border-l-red-500 bg-red-50/60",
  warning: "border-l-amber-500 bg-amber-50/60",
  info: "border-l-blue-400 bg-blue-50/40",
  ok: "border-l-emerald-500 bg-emerald-50/40",
};

const ACTIVITY_ICONS: Record<string, React.ReactNode> = {
  document_upload: <FileText className="h-3.5 w-3.5" />,
  staff_action: <Users className="h-3.5 w-3.5" />,
  travel: <Plane className="h-3.5 w-3.5" />,
  access: <Activity className="h-3.5 w-3.5" />,
  maintenance: <Home className="h-3.5 w-3.5" />,
};

const CONCIERGE_CATEGORY_COLOURS: Record<string, string> = {
  attention: "text-red-600 bg-red-50",
  upcoming_risk: "text-amber-700 bg-amber-50",
  noticed: "text-navy-700 bg-navy-50",
  recommendation: "text-emerald-700 bg-emerald-50",
};

const CONCIERGE_CATEGORY_LABELS: Record<string, string> = {
  attention: "Action Required",
  upcoming_risk: "Upcoming Risk",
  noticed: "Noticed",
  recommendation: "Recommendation",
};

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  const visibleAlerts = ALERTS.filter(
    (a) => !a.is_dismissed && !dismissedAlerts.has(a.id)
  );
  const urgentCount = visibleAlerts.filter((a) => a.severity === "urgent").length;

  const firstName = CURRENT_USER.full_name.split(" ")[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* ─── Greeting ───────────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <p className="haven-label mb-1">
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        <h1 className="haven-heading text-3xl text-charcoal-900">
          {getGreeting()}, {firstName}.
        </h1>
        {urgentCount > 0 && (
          <p className="mt-1.5 text-sm text-red-600 font-medium">
            {urgentCount} item{urgentCount > 1 ? "s" : ""} require your immediate attention.
          </p>
        )}
      </motion.div>

      {/* ─── Summary Strip ──────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {[
          { label: "Properties", value: "4", sub: "worldwide", icon: <Home className="h-5 w-5" />, href: "/dashboard/properties" },
          { label: "Staff", value: "6", sub: "active members", icon: <Users className="h-5 w-5" />, href: "/dashboard/staff" },
          { label: "Upcoming Trips", value: "2", sub: "confirmed", icon: <Plane className="h-5 w-5" />, href: "/dashboard/travel" },
          {
            label: "Alerts",
            value: String(urgentCount),
            sub: "urgent",
            icon: <AlertTriangle className="h-5 w-5" />,
            href: "#alerts",
            highlight: urgentCount > 0,
          },
        ].map((stat) => (
          <Link key={stat.label} href={stat.href} className="group block">
            <div
              className={cn(
                "haven-card haven-card-hover p-5 transition-all duration-200",
                stat.highlight && "border border-red-200"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between mb-3",
                  stat.highlight ? "text-red-600" : "text-navy-600"
                )}
              >
                {stat.icon}
                <ChevronRight className="h-4 w-4 text-charcoal-300 group-hover:text-charcoal-500 transition-colors" />
              </div>
              <p
                className={cn(
                  "text-3xl font-semibold tracking-tight",
                  stat.highlight ? "text-red-600" : "text-charcoal-900"
                )}
              >
                {stat.value}
              </p>
              <p className="haven-label mt-0.5">{stat.label}</p>
              <p className="text-xs text-charcoal-400 mt-0.5">{stat.sub}</p>
            </div>
          </Link>
        ))}
      </motion.div>

      {/* ─── Requires Attention ─────────────────────────────────────────────── */}
      {visibleAlerts.length > 0 && (
        <motion.section
          id="alerts"
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.4, delay: 0.12, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="haven-heading text-lg text-charcoal-900">Requires Attention</h2>
            <span className="haven-label">{visibleAlerts.length} active</span>
          </div>
          <div className="space-y-2">
            {visibleAlerts.map((alert: Alert) => (
              <motion.div
                key={alert.id}
                layout
                exit={{ opacity: 0, x: 20 }}
                className={cn(
                  "flex items-start gap-4 rounded-xl border-l-4 px-4 py-3.5 shadow-haven-sm",
                  ALERT_SEVERITY_BG[alert.severity]
                )}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <StatusBadge severity={alert.severity} label={alert.severity === "urgent" ? "Urgent" : alert.severity === "warning" ? "Warning" : "Info"} size="sm" />
                    {alert.due_date && (
                      <span className="text-xs text-charcoal-400">
                        Due {new Date(alert.due_date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-charcoal-900 mt-1">{alert.title}</p>
                  <p className="text-sm text-charcoal-500 mt-0.5 leading-relaxed">{alert.description}</p>
                  {alert.action_label && alert.action_href && (
                    <Link
                      href={alert.action_href}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-navy-700 hover:text-navy-900 transition-colors"
                    >
                      {alert.action_label}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
                <button
                  onClick={() => setDismissedAlerts((prev) => new Set([...prev, alert.id]))}
                  className="mt-0.5 flex-shrink-0 p-1 rounded-md text-charcoal-400 hover:text-charcoal-700 hover:bg-white/60 transition-colors"
                  aria-label="Dismiss alert"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* ─── Two-column: Schedule + Properties ──────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Today's Schedule */}
        <motion.section
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.4, delay: 0.18, ease: "easeOut" }}
          className="lg:col-span-2"
        >
          <h2 className="haven-heading text-lg text-charcoal-900 mb-4">
            Today &amp; Upcoming
          </h2>
          <div className="haven-card p-4 space-y-1">
            {TODAY_SCHEDULE.map((item, idx) => (
              <div key={item.id}>
                <div className="flex items-start gap-3 py-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <div
                      className={cn(
                        "h-8 w-8 rounded-lg flex items-center justify-center",
                        item.upcoming ? "bg-navy-50 text-navy-500" : "bg-gold-50 text-gold-600"
                      )}
                    >
                      {item.icon === "call" && <Clock className="h-4 w-4" />}
                      {item.icon === "home" && <Home className="h-4 w-4" />}
                      {item.icon === "car" && <Car className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-xs font-semibold tabular-nums",
                          item.upcoming ? "text-navy-500" : "text-gold-700"
                        )}
                      >
                        {item.time}
                      </span>
                      {item.upcoming && (
                        <span className="text-xs text-charcoal-400 font-medium">Upcoming</span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-charcoal-900 mt-0.5 leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-charcoal-400 mt-0.5">{item.detail}</p>
                  </div>
                </div>
                {idx < TODAY_SCHEDULE.length - 1 && (
                  <div className="border-t border-stone-200 mx-0" />
                )}
              </div>
            ))}
          </div>

          {/* AI Concierge Preview */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.4, delay: 0.26, ease: "easeOut" }}
            className="mt-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-600" />
                <h2 className="haven-heading text-lg text-charcoal-900">Concierge</h2>
              </div>
              <Link
                href="/dashboard/concierge"
                className="text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors flex items-center gap-1"
              >
                View All <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="haven-card divide-y divide-stone-100">
              {CONCIERGE_NOTICES.slice(0, 3).map((notice) => (
                <div key={notice.id} className="px-4 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 flex-shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                        CONCIERGE_CATEGORY_COLOURS[notice.category] ?? "text-charcoal-500 bg-stone-100"
                      )}
                    >
                      {CONCIERGE_CATEGORY_LABELS[notice.category] ?? notice.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-charcoal-900 leading-snug">
                    {notice.title}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal-400 leading-relaxed line-clamp-2">
                    {notice.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Properties Quick-View */}
        <motion.section
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.4, delay: 0.22, ease: "easeOut" }}
          className="lg:col-span-3"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="haven-heading text-lg text-charcoal-900">Properties</h2>
            <Link
              href="/dashboard/properties"
              className="text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors flex items-center gap-1"
            >
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROPERTIES.map((property) => {
              const statusInfo = PROPERTY_STATUS_MAP[property.status];
              const daysUntilInsurance = getDaysUntil(property.insurance_expires);
              return (
                <Link
                  key={property.id}
                  href={`/dashboard/properties`}
                  className="group haven-card haven-card-hover p-4 block"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="text-sm font-semibold text-charcoal-900 group-hover:text-navy-800 transition-colors leading-tight">
                        {property.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-charcoal-400">
                        <MapPin className="h-3 w-3 flex-shrink-0" />
                        {property.city}, {property.country}
                      </div>
                    </div>
                    <StatusBadge severity={statusInfo.severity} label={statusInfo.label} size="sm" />
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div>
                      <p className="haven-label">Valuation</p>
                      <p className="text-sm font-semibold text-charcoal-900 mt-0.5">
                        {property.current_valuation
                          ? formatCurrency(property.current_valuation, "GBP", "compact")
                          : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="haven-label">Insurance</p>
                      <p
                        className={cn(
                          "text-sm font-semibold mt-0.5",
                          daysUntilInsurance !== null && daysUntilInsurance < 30
                            ? "text-red-600"
                            : daysUntilInsurance !== null && daysUntilInsurance < 90
                            ? "text-amber-600"
                            : "text-charcoal-900"
                        )}
                      >
                        {property.insurance_expires
                          ? new Date(property.insurance_expires).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                            })
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-stone-100">
                    <span className="text-xs text-charcoal-400">{property.bedrooms} bed</span>
                    <span className="text-charcoal-200">·</span>
                    <span className="text-xs text-charcoal-400">{property.area_sqm} m²</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* ─── Activity Feed ──────────────────────────────────────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="haven-heading text-lg text-charcoal-900">Staff Activity</h2>
          <span className="haven-label">{ACTIVITY.length} recent actions</span>
        </div>
        <div className="haven-card divide-y divide-stone-100">
          {ACTIVITY.slice(0, 6).map((item: ActivityItem) => (
            <div key={item.id} className="flex items-start gap-3 px-4 py-3">
              <div className="flex-shrink-0 mt-0.5 h-7 w-7 rounded-full bg-stone-200 flex items-center justify-center text-charcoal-500">
                {ACTIVITY_ICONS[item.type] ?? <Activity className="h-3.5 w-3.5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm text-charcoal-700 leading-snug">
                    <span className="font-semibold text-charcoal-900">{item.actor}</span>
                    {item.actor_role && (
                      <span className="text-charcoal-400 font-normal"> · {item.actor_role}</span>
                    )}
                  </p>
                  <span className="text-xs text-charcoal-400 flex-shrink-0 tabular-nums">
                    {formatRelativeDate(item.created_at)}
                  </span>
                </div>
                <p className="text-xs text-charcoal-500 mt-0.5 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
