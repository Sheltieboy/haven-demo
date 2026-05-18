"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  ShieldCheck,
  Lock,
  LockOpen,
  Phone,
  Scroll,
  Key,
  Heart,
  FileText,
  Plus,
  X,
  Eye,
  ChevronRight,
  Clock,
  User,
  CheckCircle,
} from "lucide-react";
import { VAULT_ITEMS } from "@/data/seed";
import { cn, formatDate, ROLE_LABELS } from "@/lib/utils";
import type { VaultItem, VaultItemType, UserRole } from "@/types";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const TYPE_ICONS: Record<VaultItemType, React.ReactNode> = {
  emergency_contact: <Phone className="h-5 w-5" />,
  legal_instruction: <Scroll className="h-5 w-5" />,
  inheritance: <FileText className="h-5 w-5" />,
  digital_access: <Key className="h-5 w-5" />,
  protocol: <Shield className="h-5 w-5" />,
  medical: <Heart className="h-5 w-5" />,
  financial_summary: <FileText className="h-5 w-5" />,
};

const TYPE_LABELS: Record<VaultItemType, string> = {
  emergency_contact: "Emergency Contacts",
  legal_instruction: "Legal Instruction",
  inheritance: "Inheritance",
  digital_access: "Digital Access",
  protocol: "Security Protocol",
  medical: "Medical Record",
  financial_summary: "Financial Summary",
};

const TYPE_COLOURS: Record<VaultItemType, string> = {
  emergency_contact: "bg-red-50 text-red-600",
  legal_instruction: "bg-navy-50 text-navy-600",
  inheritance: "bg-navy-50 text-navy-600",
  digital_access: "bg-amber-50 text-amber-600",
  protocol: "bg-stone-100 text-charcoal-600",
  medical: "bg-rose-50 text-rose-600",
  financial_summary: "bg-emerald-50 text-emerald-600",
};

function formatContent(content: string): React.ReactNode {
  const lines = content.split("\n").filter(Boolean);
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        // Numbered list detection
        const numbered = line.match(/^(\d+)\.\s+(.+)/);
        if (numbered) {
          return (
            <div key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-navy-100 text-navy-700 text-xs font-semibold flex items-center justify-center mt-0.5">
                {numbered[1]}
              </span>
              <span className="text-sm text-charcoal-700">{numbered[2]}</span>
            </div>
          );
        }
        // Key: value pattern
        const kv = line.match(/^(.+?):\s+(.+)/);
        if (kv) {
          return (
            <div key={i} className="flex items-baseline gap-2">
              <span className="text-xs font-semibold text-charcoal-500 min-w-0 flex-shrink-0 w-40">{kv[1]}</span>
              <span className="text-sm text-charcoal-800">{kv[2]}</span>
            </div>
          );
        }
        return (
          <p key={i} className="text-sm text-charcoal-700">{line}</p>
        );
      })}
    </div>
  );
}

function VaultRecordModal({
  item,
  onClose,
}: {
  item: VaultItem;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl bg-ivory-100 rounded-2xl shadow-haven-xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="bg-navy-700 px-6 py-5 relative">
          <button
            onClick={onClose}
            className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-navy-600 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>
          <div className="flex items-start gap-3">
            <div className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
              "bg-white/10 text-white"
            )}>
              {TYPE_ICONS[item.type]}
            </div>
            <div>
              <p className="text-navy-200 text-xs font-medium uppercase tracking-widest mb-1">
                {TYPE_LABELS[item.type]}
              </p>
              <h2 className="font-serif text-xl font-semibold text-white leading-snug">
                {item.title}
              </h2>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-navy-300">
              {item.is_encrypted ? (
                <>
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Encrypted at rest</span>
                </>
              ) : (
                <>
                  <LockOpen className="h-3.5 w-3.5 text-navy-300" />
                  <span>Not encrypted</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-navy-300">
              <Clock className="h-3.5 w-3.5" />
              Updated {formatDate(item.updated_at)}
            </div>
          </div>
        </div>

        {/* Access Roles */}
        <div className="px-6 py-3 bg-stone-100 border-b border-stone-200 flex items-center gap-2">
          <User className="h-3.5 w-3.5 text-charcoal-400" />
          <span className="text-xs text-charcoal-500">Access: </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {item.access_roles.map(role => (
              <span
                key={role}
                className="text-xs font-medium text-navy-700 bg-navy-50 px-2 py-0.5 rounded-full"
              >
                {ROLE_LABELS[role] ?? role}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          {item.content ? (
            <div className="bg-white rounded-xl border border-stone-200 p-5">
              {formatContent(item.content)}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-stone-200 p-5 text-center text-sm text-charcoal-400">
              No content on record
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-5">
          <div className="flex items-center gap-2 text-xs text-charcoal-400 bg-stone-50 rounded-lg px-4 py-2.5 border border-stone-200">
            <Eye className="h-3.5 w-3.5" />
            <span>This record view has been logged and audited.</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function VaultCard({
  item,
  onView,
}: {
  item: VaultItem;
  onView: (item: VaultItem) => void;
}) {
  return (
    <motion.div variants={fadeUp} className="haven-card haven-card-hover p-5">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
          TYPE_COLOURS[item.type]
        )}>
          {TYPE_ICONS[item.type]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-charcoal-400 mb-0.5">
                {TYPE_LABELS[item.type]}
              </p>
              <h3 className="text-sm font-semibold text-charcoal-800 leading-snug">
                {item.title}
              </h3>
            </div>
            <button
              onClick={() => onView(item)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy-600 bg-navy-50 rounded-lg hover:bg-navy-100 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              View Record
            </button>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 mt-2.5 flex-wrap">
            {/* Encryption */}
            <div className="flex items-center gap-1">
              {item.is_encrypted ? (
                <>
                  <Lock className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-xs text-emerald-600 font-medium">Encrypted at rest</span>
                </>
              ) : (
                <>
                  <LockOpen className="h-3.5 w-3.5 text-charcoal-400" />
                  <span className="text-xs text-charcoal-400">Not encrypted</span>
                </>
              )}
            </div>

            {/* Updated */}
            <div className="flex items-center gap-1 text-xs text-charcoal-400">
              <Clock className="h-3 w-3" />
              Updated {formatDate(item.updated_at)}
            </div>
          </div>

          {/* Access Roles */}
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            <span className="text-xs text-charcoal-400 mr-0.5">Access:</span>
            {item.access_roles.map(role => (
              <span
                key={role}
                className="text-xs font-medium text-charcoal-600 bg-stone-100 px-2 py-0.5 rounded-full"
              >
                {ROLE_LABELS[role] ?? role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VaultPage() {
  const [selectedItem, setSelectedItem] = useState<VaultItem | null>(null);

  return (
    <div className="min-h-screen bg-ivory-100 px-6 py-8 lg:px-10">
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger}
        className="max-w-4xl mx-auto"
      >
        {/* Page Header */}
        <motion.div variants={fadeUp} className="flex items-start justify-between mb-7">
          <div>
            <p className="haven-label mb-1">Private Records</p>
            <h1 className="haven-heading text-3xl">The Vault</h1>
            <p className="text-charcoal-400 mt-1 text-sm max-w-md">
              Encrypted private records — accessible only to authorised roles
            </p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-navy-600 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors shadow-haven-sm">
            <Plus className="h-4 w-4" />
            Add Record
          </button>
        </motion.div>

        {/* Security Banner */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-between bg-white border border-emerald-200 rounded-xl px-5 py-4 mb-4 shadow-haven-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-charcoal-800">
                All vault records are encrypted at rest.
              </p>
              <p className="text-xs text-charcoal-400 mt-0.5">
                Access is logged and audited. Each view is recorded against your account.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0">
            <CheckCircle className="h-3.5 w-3.5" />
            Secure
          </div>
        </motion.div>

        {/* Access Reminder */}
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-2.5 bg-navy-50 border border-navy-100 rounded-xl px-5 py-3 mb-7"
        >
          <Lock className="h-4 w-4 text-navy-500" />
          <p className="text-sm text-navy-700">
            You are signed in as <strong>Principal</strong> — full vault access
          </p>
        </motion.div>

        {/* Vault Items */}
        <motion.div variants={stagger} className="space-y-3">
          {VAULT_ITEMS.map(item => (
            <VaultCard key={item.id} item={item} onView={setSelectedItem} />
          ))}
        </motion.div>

        {/* Audit Log Teaser */}
        <motion.div variants={fadeUp} className="mt-8 pt-6 border-t border-stone-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-charcoal-500">
              <div className="w-7 h-7 rounded-full bg-charcoal-100 flex items-center justify-center text-xs font-semibold text-charcoal-600">
                MC
              </div>
              <span>
                Last accessed by <span className="font-medium text-charcoal-700">Margaret Chen (PA)</span> — 2 hours ago
              </span>
            </div>
            <button className="flex items-center gap-1 text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors">
              View audit log
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Record Modal */}
      <AnimatePresence>
        {selectedItem && (
          <VaultRecordModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
