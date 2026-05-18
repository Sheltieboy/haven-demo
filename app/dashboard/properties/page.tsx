"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Home,
  MapPin,
  Bed,
  Square,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  X,
  ChevronRight,
  ArrowUpRight,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { PROPERTIES, PROPERTY_TASKS } from "@/data/seed";
import {
  cn,
  formatCurrency,
  formatDate,
  getDaysUntil,
  getExpiryStatus,
  PROPERTY_TYPE_LABELS,
} from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Property, PropertyTask } from "@/types";

const PROPERTY_STATUS_MAP: Record<
  string,
  { severity: "ok" | "warning" | "urgent" | "neutral"; label: string }
> = {
  active: { severity: "ok", label: "Active" },
  seasonal: { severity: "warning", label: "Seasonal" },
  maintenance: { severity: "urgent", label: "Maintenance" },
  vacant: { severity: "neutral", label: "Vacant" },
};

const PROPERTY_STATUS_LEGEND = [
  { severity: "ok" as const, label: "Active", desc: "Occupied / fully operational" },
  { severity: "warning" as const, label: "Seasonal", desc: "Off-season or intermittent use" },
  { severity: "urgent" as const, label: "Maintenance", desc: "Undergoing works or service" },
  { severity: "neutral" as const, label: "Vacant", desc: "Empty, not in active use" },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

function InsuranceDate({ dateString }: { dateString?: string }) {
  if (!dateString) return <span className="text-charcoal-400">—</span>;
  const days = getDaysUntil(dateString);
  const formatted = formatDate(dateString, { day: "numeric", month: "short", year: "numeric" });
  if (days === null) return <span className="text-charcoal-900 font-medium">{formatted}</span>;

  if (days < 0) {
    return (
      <span className="text-red-700 font-semibold">
        {formatted}
        <span className="ml-1 text-xs font-normal">(expired)</span>
      </span>
    );
  }
  if (days < 30) {
    return (
      <span className="text-red-600 font-semibold">
        {formatted}
        <span className="ml-1 text-xs font-normal">({days}d)</span>
      </span>
    );
  }
  if (days < 90) {
    return (
      <span className="text-amber-700 font-semibold">
        {formatted}
        <span className="ml-1 text-xs font-normal">({days}d)</span>
      </span>
    );
  }
  return <span className="text-charcoal-900 font-medium">{formatted}</span>;
}

function PropertyCard({ property, tasks }: { property: Property; tasks: PropertyTask[] }) {
  const [expanded, setExpanded] = useState(false);
  const statusInfo = PROPERTY_STATUS_MAP[property.status];
  const insuranceStatus = getExpiryStatus(property.insurance_expires);
  const openTasks = tasks.filter(
    (t) => t.property_id === property.id && t.status !== "completed"
  );
  const urgentTasks = openTasks.filter((t) => t.priority === "urgent");

  return (
    <motion.div
      layout
      className="haven-card overflow-hidden"
    >
      {/* Card Header */}
      <div className="p-6 pb-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <StatusBadge severity={statusInfo.severity} label={statusInfo.label} size="sm" />
              <span className="text-xs text-charcoal-400">
                {PROPERTY_TYPE_LABELS[property.type] ?? property.type}
              </span>
            </div>
            <h3 className="haven-heading text-xl text-charcoal-900 leading-tight">
              {property.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-sm text-charcoal-400">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
              {property.address ?? `${property.city}, ${property.country}`}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 py-4 border-y border-stone-100">
          <div>
            <p className="haven-label">Valuation</p>
            <p className="mt-1 text-lg font-semibold text-charcoal-900 tabular-nums leading-tight">
              {property.current_valuation
                ? formatCurrency(property.current_valuation, "GBP", "compact")
                : "—"}
            </p>
          </div>
          <div>
            <p className="haven-label">Bedrooms</p>
            <div className="flex items-center gap-1 mt-1">
              <Bed className="h-4 w-4 text-charcoal-400" />
              <p className="text-lg font-semibold text-charcoal-900">
                {property.bedrooms ?? "—"}
              </p>
            </div>
          </div>
          <div>
            <p className="haven-label">Area</p>
            <div className="flex items-center gap-1 mt-1">
              <Square className="h-4 w-4 text-charcoal-400" />
              <p className="text-lg font-semibold text-charcoal-900">
                {property.area_sqm ? `${property.area_sqm}m²` : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Insurance & Tasks */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
              <ShieldCheck
                className={cn(
                  "h-3.5 w-3.5",
                  insuranceStatus === "urgent"
                    ? "text-red-500"
                    : insuranceStatus === "warning"
                    ? "text-amber-500"
                    : "text-emerald-500"
                )}
              />
              Insurance expires
            </div>
            <InsuranceDate dateString={property.insurance_expires} />
          </div>

          {property.next_service_date && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
                <Wrench className="h-3.5 w-3.5 text-charcoal-400" />
                Next service
              </div>
              <span className="text-sm font-medium text-charcoal-900">
                {formatDate(property.next_service_date, { day: "numeric", month: "short" })}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
              <Calendar className="h-3.5 w-3.5 text-charcoal-400" />
              Open tasks
            </div>
            <div className="flex items-center gap-1.5">
              {urgentTasks.length > 0 && (
                <span className="flex items-center gap-1 text-xs font-semibold text-red-600">
                  <AlertTriangle className="h-3 w-3" />
                  {urgentTasks.length} urgent
                </span>
              )}
              <span className="text-sm font-semibold text-charcoal-900">{openTasks.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Tasks */}
      <AnimatePresence>
        {expanded && openTasks.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-stone-100"
          >
            <div className="px-6 py-4 bg-stone-50/60 space-y-2">
              <p className="haven-label mb-2">Tasks</p>
              {openTasks.map((task) => (
                <div key={task.id} className="flex items-start gap-2.5 py-1.5">
                  <span
                    className={cn(
                      "mt-0.5 flex-shrink-0 h-2 w-2 rounded-full",
                      task.priority === "urgent"
                        ? "bg-red-500"
                        : task.priority === "high"
                        ? "bg-amber-500"
                        : task.priority === "medium"
                        ? "bg-blue-400"
                        : "bg-stone-400"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-charcoal-800 font-medium leading-snug">
                      {task.title}
                    </p>
                    {task.due_date && (
                      <p className="text-xs text-charcoal-400 mt-0.5">
                        Due {formatDate(task.due_date, { day: "numeric", month: "short" })}
                      </p>
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium px-1.5 py-0.5 rounded",
                      task.status === "in_progress"
                        ? "text-blue-700 bg-blue-50"
                        : "text-charcoal-500 bg-stone-100"
                    )}
                  >
                    {task.status === "in_progress" ? "In progress" : "Open"}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="px-6 py-3 bg-stone-50/40 border-t border-stone-100 flex items-center justify-between">
        {openTasks.length > 0 ? (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-xs font-medium text-navy-600 hover:text-navy-900 transition-colors flex items-center gap-1"
          >
            {expanded ? "Hide tasks" : `Show ${openTasks.length} task${openTasks.length > 1 ? "s" : ""}`}
            <ChevronRight
              className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-90")}
            />
          </button>
        ) : (
          <span className="text-xs text-charcoal-400">No open tasks</span>
        )}
        <Link
          href={`/dashboard/properties`}
          className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-500 hover:text-charcoal-800 transition-colors"
        >
          View property
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function PropertiesPage() {
  const totalValue = PROPERTIES.reduce((sum, p) => sum + (p.current_valuation ?? 0), 0);

  const propertiesNeedingAttention = PROPERTIES.filter((p) => {
    const insExpiry = getExpiryStatus(p.insurance_expires);
    return p.status === "maintenance" || insExpiry === "urgent" || insExpiry === "warning";
  });

  const nextMaintenance = PROPERTIES.filter((p) => p.next_service_date)
    .sort((a, b) =>
      new Date(a.next_service_date!).getTime() - new Date(b.next_service_date!).getTime()
    )[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* ─── Header ─────────────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between"
      >
        <div>
          <p className="haven-label mb-1">Portfolio</p>
          <h1 className="haven-heading text-3xl text-charcoal-900">Properties</h1>
          <p className="mt-1 text-sm text-charcoal-400">
            {PROPERTIES.length} residences across{" "}
            {[...new Set(PROPERTIES.map((p) => p.country))].length} countries
          </p>
        </div>

        {/* Summary Panel */}
        <div className="haven-card p-5 sm:w-80 flex-shrink-0">
          <p className="haven-label mb-3">Portfolio Summary</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-charcoal-500">
                <TrendingUp className="h-3.5 w-3.5" />
                Total value
              </div>
              <span className="text-sm font-semibold text-charcoal-900">
                {formatCurrency(totalValue, "GBP", "compact")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-charcoal-500">
                <Wrench className="h-3.5 w-3.5" />
                Next service due
              </div>
              <span className="text-sm font-medium text-charcoal-900">
                {nextMaintenance
                  ? formatDate(nextMaintenance.next_service_date, { day: "numeric", month: "short" })
                  : "—"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-charcoal-500">
                <AlertTriangle className="h-3.5 w-3.5" />
                Need attention
              </div>
              <span
                className={cn(
                  "text-sm font-semibold",
                  propertiesNeedingAttention.length > 0 ? "text-amber-700" : "text-emerald-600"
                )}
              >
                {propertiesNeedingAttention.length}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── Property Grid ──────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {PROPERTIES.map((property, idx) => (
          <motion.div
            key={property.id}
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.35, delay: 0.08 * idx, ease: "easeOut" }}
          >
            <PropertyCard property={property} tasks={PROPERTY_TASKS} />
          </motion.div>
        ))}
      </motion.div>

      {/* ─── Status Legend ──────────────────────────────────────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
        className="haven-card p-5"
      >
        <p className="haven-label mb-4">Status Legend</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PROPERTY_STATUS_LEGEND.map((item) => (
            <div key={item.label} className="flex items-start gap-2.5">
              <div className="mt-0.5">
                <StatusBadge severity={item.severity} label={item.label} size="sm" />
              </div>
              <p className="text-xs text-charcoal-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
