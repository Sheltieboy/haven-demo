"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Shield,
  Bell,
  CreditCard,
  ChevronRight,
  Edit,
  CheckCircle,
  Lock,
  Smartphone,
  LogOut,
  AlertTriangle,
  Users,
  Mail,
  Crown,
} from "lucide-react";
import { CURRENT_USER, FAMILY_OFFICE } from "@/data/seed";
import { cn, initials, ROLE_LABELS } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

interface ToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn(
        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-navy-400 focus:ring-offset-2",
        enabled ? "bg-navy-600" : "bg-stone-300"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          enabled ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

function SectionCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("haven-card overflow-hidden", className)}>
      {children}
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center text-navy-600">
          {icon}
        </div>
        <h2 className="text-sm font-semibold text-charcoal-800">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function SettingsRow({
  label,
  value,
  meta,
  action,
  icon,
}: {
  label: string;
  value?: React.ReactNode;
  meta?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-stone-50 last:border-0">
      <div className="flex items-center gap-3">
        {icon && <div className="text-charcoal-300">{icon}</div>}
        <div>
          <p className="text-sm text-charcoal-500">{label}</p>
          {value && <p className="text-sm font-medium text-charcoal-800 mt-0.5">{value}</p>}
          {meta && <p className="text-xs text-charcoal-400 mt-0.5">{meta}</p>}
        </div>
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

const TEAM_MEMBERS = [
  {
    id: "user_001",
    name: "Edward Ashford",
    email: "edward.ashford@ashfordfamilyoffice.com",
    role: "principal" as const,
    isCurrentUser: true,
  },
  {
    id: "user_002",
    name: "Catherine Ashford",
    email: "catherine.ashford@ashfordfamilyoffice.com",
    role: "family_member" as const,
    isCurrentUser: false,
  },
  {
    id: "staff_001",
    name: "Margaret Chen",
    email: "m.chen@ashfordfamilyoffice.com",
    role: "pa" as const,
    isCurrentUser: false,
  },
];

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    documentExpiry: true,
    travelReminders: true,
    staffUpdates: true,
  });

  const toggle = (key: keyof typeof notifications) =>
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="min-h-screen bg-ivory-100 px-6 py-8 lg:px-10">
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger}
        className="max-w-3xl mx-auto"
      >
        {/* Page Header */}
        <motion.div variants={fadeUp} className="mb-8">
          <p className="haven-label mb-1">Account</p>
          <h1 className="haven-heading text-3xl">Settings</h1>
        </motion.div>

        <div className="space-y-6">

          {/* Profile Section */}
          <motion.div variants={fadeUp}>
            <SectionCard>
              <SectionHeader
                icon={<User className="h-4 w-4" />}
                title="Profile"
                action={
                  <button className="flex items-center gap-1.5 text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors">
                    <Edit className="h-3.5 w-3.5" />
                    Edit Profile
                  </button>
                }
              />
              <div className="px-6 py-5">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-navy-600 flex items-center justify-center text-xl font-semibold text-white shadow-haven-sm">
                    {initials(CURRENT_USER.full_name)}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal-800">
                      {CURRENT_USER.full_name}
                    </h3>
                    <p className="text-sm text-charcoal-400 mt-0.5">{CURRENT_USER.email}</p>
                    <div className="mt-2">
                      <StatusBadge severity="ok" label={ROLE_LABELS[CURRENT_USER.role]} size="sm" />
                    </div>
                  </div>
                </div>
                <div className="bg-stone-50 rounded-xl divide-y divide-stone-100">
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Full name</span>
                    <span className="text-sm font-medium text-charcoal-700">{CURRENT_USER.full_name}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Email</span>
                    <span className="text-sm font-medium text-charcoal-700">{CURRENT_USER.email}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Role</span>
                    <span className="text-sm font-medium text-charcoal-700">{ROLE_LABELS[CURRENT_USER.role]}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Member since</span>
                    <span className="text-sm font-medium text-charcoal-700">June 2023</span>
                  </div>
                </div>
              </div>
            </SectionCard>
          </motion.div>

          {/* Family Office Section */}
          <motion.div variants={fadeUp}>
            <SectionCard>
              <SectionHeader
                icon={<Crown className="h-4 w-4" />}
                title="Family Office"
              />
              <div className="px-6 py-4 border-b border-stone-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-charcoal-800">{FAMILY_OFFICE.name}</p>
                    <p className="text-xs text-charcoal-400 mt-0.5">ID: {FAMILY_OFFICE.id}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-gold-100 text-gold-600 border border-gold-200">
                    <Crown className="h-3 w-3" />
                    White Glove
                  </span>
                </div>
              </div>

              {/* Team Members */}
              <div className="px-6 py-4">
                <p className="haven-label mb-3">Members</p>
                <div className="space-y-3">
                  {TEAM_MEMBERS.map(member => (
                    <div key={member.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold",
                          member.role === "principal" ? "bg-navy-600 text-white" :
                          member.role === "pa" ? "bg-stone-200 text-charcoal-700" :
                          "bg-gold-100 text-gold-700"
                        )}>
                          {initials(member.name)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-charcoal-800">{member.name}</p>
                            {member.isCurrentUser && (
                              <span className="text-xs text-charcoal-400">(you)</span>
                            )}
                          </div>
                          <p className="text-xs text-charcoal-400">{member.email}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-charcoal-500 bg-stone-100 px-2.5 py-1 rounded-full">
                        {ROLE_LABELS[member.role]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>
          </motion.div>

          {/* Security Section */}
          <motion.div variants={fadeUp}>
            <SectionCard>
              <SectionHeader
                icon={<Shield className="h-4 w-4" />}
                title="Security"
              />
              <SettingsRow
                label="Two-Factor Authentication"
                value={
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-medium text-emerald-700">Enabled</span>
                  </div>
                }
                meta="Authenticator app configured"
                icon={<Smartphone className="h-4 w-4" />}
                action={
                  <button className="text-xs font-medium text-charcoal-500 hover:text-charcoal-700 transition-colors">
                    Manage
                  </button>
                }
              />
              <SettingsRow
                label="Password"
                meta="Last changed 3 months ago"
                icon={<Lock className="h-4 w-4" />}
                action={
                  <button className="text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors">
                    Change Password
                  </button>
                }
              />
              <SettingsRow
                label="Active Sessions"
                value="2 devices"
                meta="MacBook Pro (London) · iPhone 15 Pro"
                icon={<Smartphone className="h-4 w-4" />}
                action={
                  <button className="text-xs font-medium text-red-500 hover:text-red-700 transition-colors flex items-center gap-1">
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out all
                  </button>
                }
              />
            </SectionCard>
          </motion.div>

          {/* Notifications Section */}
          <motion.div variants={fadeUp}>
            <SectionCard>
              <SectionHeader
                icon={<Bell className="h-4 w-4" />}
                title="Notification Preferences"
              />
              {[
                { key: "emailAlerts" as const, label: "Email Alerts", desc: "Critical alerts sent to your email" },
                { key: "documentExpiry" as const, label: "Document Expiry Reminders", desc: "Notified 90, 30, and 7 days before expiry" },
                { key: "travelReminders" as const, label: "Travel Reminders", desc: "Pre-departure checklists and updates" },
                { key: "staffUpdates" as const, label: "Staff Updates", desc: "Notifications when staff complete tasks" },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between px-6 py-4 border-b border-stone-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-charcoal-700">{label}</p>
                    <p className="text-xs text-charcoal-400 mt-0.5">{desc}</p>
                  </div>
                  <Toggle
                    enabled={notifications[key]}
                    onChange={() => toggle(key)}
                  />
                </div>
              ))}
            </SectionCard>
          </motion.div>

          {/* Plan & Billing Section */}
          <motion.div variants={fadeUp}>
            <SectionCard>
              <SectionHeader
                icon={<CreditCard className="h-4 w-4" />}
                title="Plan & Billing"
                action={
                  <button className="flex items-center gap-1.5 text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors">
                    Manage Billing
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                }
              />
              <div className="px-6 py-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-serif text-lg font-semibold text-charcoal-800">White Glove</span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-100 text-gold-600 border border-gold-200">
                        Bespoke
                      </span>
                    </div>
                    <p className="text-sm text-charcoal-400">Private family office operating system</p>
                  </div>
                </div>
                <div className="bg-stone-50 rounded-xl divide-y divide-stone-100">
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Billing contact</span>
                    <span className="text-sm font-medium text-charcoal-700">Margaret Chen (PA)</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Renewal</span>
                    <span className="text-sm font-medium text-charcoal-700">Annual · June 2027</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs text-charcoal-400">Status</span>
                    <StatusBadge severity="ok" label="Active" size="sm" />
                  </div>
                </div>
              </div>
            </SectionCard>
          </motion.div>

          {/* Danger Zone */}
          <motion.div variants={fadeUp}>
            <div className="border-2 border-red-100 rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2.5 px-6 py-4 border-b border-red-100 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <h2 className="text-sm font-semibold text-red-700">Danger Zone</h2>
              </div>
              <div className="px-6 py-5 bg-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-charcoal-800">Request Account Deletion</p>
                    <p className="text-xs text-charcoal-400 mt-0.5 max-w-sm">
                      Permanently delete your Haven account and all associated data. This action cannot be undone.
                      A member of our team will contact you to confirm.
                    </p>
                  </div>
                  <button className="flex-shrink-0 ml-4 px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                    Request Deletion
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}
