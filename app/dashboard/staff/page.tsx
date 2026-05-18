"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Home,
  Users,
  Shield,
  Calendar,
  Building2,
} from "lucide-react";
import { STAFF_MEMBERS, PROPERTIES } from "@/data/seed";
import { cn, initials, STAFF_ROLE_LABELS, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { StaffMember } from "@/types";

const ACCESS_LEVEL_STYLES: Record<
  string,
  { label: string; className: string }
> = {
  full: {
    label: "Full Access",
    className: "bg-navy-100 text-navy-800 border border-navy-200",
  },
  limited: {
    label: "Limited",
    className: "bg-stone-100 text-charcoal-600 border border-stone-200",
  },
  view_only: {
    label: "View Only",
    className: "bg-white text-charcoal-500 border border-stone-200",
  },
};

const AVATAR_COLOURS = [
  "bg-navy-100 text-navy-800",
  "bg-gold-50 text-gold-800",
  "bg-stone-200 text-charcoal-700",
  "bg-emerald-50 text-emerald-800",
  "bg-rose-50 text-rose-800",
  "bg-purple-50 text-purple-800",
];

const ROLE_DISTRIBUTION = [
  { role: "pa", label: "PA", count: 1 },
  { role: "estate_manager", label: "Estate Manager", count: 1 },
  { role: "driver", label: "Driver", count: 1 },
  { role: "housekeeper", label: "Housekeeper", count: 2 },
  { role: "security", label: "Security", count: 1 },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const PROPERTY_NAME: Record<string, string> = Object.fromEntries(
  PROPERTIES.map((p) => [p.id, p.name])
);

function StaffCard({
  member,
  index,
}: {
  member: StaffMember;
  index: number;
}) {
  const avatarColour = AVATAR_COLOURS[index % AVATAR_COLOURS.length];
  const accessStyle = ACCESS_LEVEL_STYLES[member.access_level];
  const roleLabel = STAFF_ROLE_LABELS[member.role] ?? member.role;
  const assignedPropertyNames = member.assigned_properties
    .map((id) => PROPERTY_NAME[id] ?? id)
    .filter(Boolean);

  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      transition={{ duration: 0.35, delay: 0.07 * index, ease: "easeOut" }}
      className="haven-card p-6 flex flex-col"
    >
      {/* Top: Avatar + Name + Status */}
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex-shrink-0 h-12 w-12 rounded-2xl flex items-center justify-center font-semibold text-base tracking-wide shadow-haven-sm",
            avatarColour
          )}
        >
          {initials(member.full_name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-semibold text-charcoal-900 leading-tight">
              {member.full_name}
            </h3>
            <StatusBadge
              severity={
                member.status === "active"
                  ? "ok"
                  : member.status === "on_leave"
                  ? "warning"
                  : "neutral"
              }
              label={
                member.status === "active"
                  ? "Active"
                  : member.status === "on_leave"
                  ? "On Leave"
                  : "Former"
              }
              size="sm"
            />
          </div>
          <p className="mt-0.5 text-sm text-charcoal-500">{roleLabel}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-stone-100" />

      {/* Details */}
      <div className="flex-1 space-y-2.5">
        {/* Access Level */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-charcoal-400">
            <Shield className="h-3.5 w-3.5" />
            Access level
          </div>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-semibold",
              accessStyle.className
            )}
          >
            {accessStyle.label}
          </span>
        </div>

        {/* Start date */}
        {member.start_date && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-charcoal-400">
              <Calendar className="h-3.5 w-3.5" />
              Joined
            </div>
            <span className="text-xs font-medium text-charcoal-700">
              {formatDate(member.start_date, {
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        )}

        {/* Assigned Properties */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mt-0.5">
            <Home className="h-3.5 w-3.5" />
            Properties
          </div>
          <div className="text-right">
            {assignedPropertyNames.length > 0 ? (
              <div className="flex flex-col gap-1 items-end">
                {assignedPropertyNames.map((name) => (
                  <span
                    key={name}
                    className="text-xs font-medium text-charcoal-700 bg-stone-100 rounded-md px-2 py-0.5"
                  >
                    {name}
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-xs text-charcoal-400">—</span>
            )}
          </div>
        </div>
      </div>

      {/* Contact Footer */}
      {(member.email || member.phone) && (
        <div className="mt-4 pt-4 border-t border-stone-100 space-y-2">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 text-xs text-navy-700 hover:text-navy-900 transition-colors group"
            >
              <Mail className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate group-hover:underline">{member.email}</span>
            </a>
          )}
          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="flex items-center gap-2 text-xs text-charcoal-500 hover:text-charcoal-800 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 flex-shrink-0" />
              {member.phone}
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function StaffPage() {
  const activeCount = STAFF_MEMBERS.filter((s) => s.status === "active").length;
  const coveredProperties = new Set(
    STAFF_MEMBERS.flatMap((s) => s.assigned_properties)
  ).size;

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
          <p className="haven-label mb-1">Household &amp; Estate</p>
          <h1 className="haven-heading text-3xl text-charcoal-900">Staff</h1>
          <p className="mt-1 text-sm text-charcoal-400">
            {STAFF_MEMBERS.length} team members · {coveredProperties} properties covered
          </p>
        </div>

        {/* Quick Stats + Role Distribution */}
        <div className="haven-card p-5 sm:w-80 flex-shrink-0 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-stone-50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mb-1">
                <Users className="h-3.5 w-3.5" />
                Active staff
              </div>
              <p className="text-2xl font-semibold text-charcoal-900">{activeCount}</p>
            </div>
            <div className="rounded-xl bg-stone-50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mb-1">
                <Building2 className="h-3.5 w-3.5" />
                Properties
              </div>
              <p className="text-2xl font-semibold text-charcoal-900">{coveredProperties}</p>
            </div>
          </div>

          {/* Role distribution */}
          <div>
            <p className="haven-label mb-2.5">By Role</p>
            <div className="space-y-1.5">
              {ROLE_DISTRIBUTION.map((r) => {
                const pct = (r.count / STAFF_MEMBERS.length) * 100;
                return (
                  <div key={r.role} className="flex items-center gap-3">
                    <div className="w-24 flex-shrink-0">
                      <p className="text-xs text-charcoal-600 truncate">{r.label}</p>
                    </div>
                    <div className="flex-1 h-1.5 rounded-full bg-stone-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-navy-600"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-4 text-right text-xs font-semibold text-charcoal-500 tabular-nums">
                      {r.count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Text summary */}
          <p className="text-xs text-charcoal-400 pt-1 border-t border-stone-100">
            1 PA · 1 Estate Manager · 1 Driver · 2 Housekeepers · 1 Security
          </p>
        </div>
      </motion.div>

      {/* ─── Staff Grid ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STAFF_MEMBERS.map((member, idx) => (
          <StaffCard key={member.id} member={member} index={idx} />
        ))}
      </div>

      {/* ─── Access Level Legend ─────────────────────────────────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        className="haven-card p-5"
      >
        <p className="haven-label mb-4">Access Level Guide</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Object.entries(ACCESS_LEVEL_STYLES).map(([key, value]) => (
            <div key={key} className="flex items-start gap-3">
              <span
                className={cn(
                  "mt-0.5 flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                  value.className
                )}
              >
                {value.label}
              </span>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                {key === "full"
                  ? "Can view and manage all records, tasks, and documents."
                  : key === "limited"
                  ? "Access to assigned properties and relevant tasks only."
                  : "Read-only access to authorised areas."}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
