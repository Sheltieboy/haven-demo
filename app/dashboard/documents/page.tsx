"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Upload,
  AlertTriangle,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Plane,
  Stethoscope,
  Calculator,
  CreditCard,
  File,
  ChevronDown,
  X,
  Calendar,
} from "lucide-react";
import { DOCUMENTS } from "@/data/seed";
import {
  cn,
  formatDate,
  getDaysUntil,
  getExpiryStatus,
  DOCUMENT_CATEGORY_LABELS,
} from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Document, DocumentCategory } from "@/types";

const CATEGORY_TABS: Array<{ key: DocumentCategory | "all"; label: string }> = [
  { key: "all", label: "All" },
  { key: "passport", label: "Passports" },
  { key: "legal", label: "Legal" },
  { key: "insurance", label: "Insurance" },
  { key: "medical", label: "Medical" },
  { key: "tax", label: "Tax" },
  { key: "membership", label: "Memberships" },
];

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  passport: <Plane className="h-4 w-4" />,
  legal: <FileText className="h-4 w-4" />,
  insurance: <ShieldCheck className="h-4 w-4" />,
  medical: <Stethoscope className="h-4 w-4" />,
  tax: <Calculator className="h-4 w-4" />,
  membership: <CreditCard className="h-4 w-4" />,
  property: <File className="h-4 w-4" />,
  financial: <File className="h-4 w-4" />,
  employment: <File className="h-4 w-4" />,
  other: <File className="h-4 w-4" />,
};

const CATEGORY_COLOURS: Record<string, string> = {
  passport: "text-navy-700 bg-navy-50",
  legal: "text-charcoal-700 bg-stone-100",
  insurance: "text-emerald-700 bg-emerald-50",
  medical: "text-rose-700 bg-rose-50",
  tax: "text-amber-700 bg-amber-50",
  membership: "text-purple-700 bg-purple-50",
  property: "text-blue-700 bg-blue-50",
  financial: "text-teal-700 bg-teal-50",
  other: "text-charcoal-600 bg-stone-100",
};

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

function ExpiryCell({ dateString }: { dateString?: string }) {
  if (!dateString) {
    return (
      <span className="text-xs text-charcoal-400 italic">No expiry</span>
    );
  }

  const days = getDaysUntil(dateString);
  const formatted = formatDate(dateString, { day: "numeric", month: "short", year: "numeric" });

  if (days === null) return <span className="text-sm text-charcoal-900">{formatted}</span>;

  if (days < 0) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
        <span className="text-sm font-semibold text-red-700">{formatted}</span>
        <span className="text-xs text-red-500">(expired)</span>
      </div>
    );
  }
  if (days < 30) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
        <span className="text-sm font-semibold text-red-700">{formatted}</span>
        <span className="text-xs text-red-500">({days}d)</span>
      </div>
    );
  }
  if (days < 90) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0" />
        <span className="text-sm font-semibold text-amber-700">{formatted}</span>
        <span className="text-xs text-amber-600">({days}d)</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
      <span className="text-sm text-charcoal-900">{formatted}</span>
    </div>
  );
}

function DocumentRow({ doc }: { doc: Document }) {
  const categoryColour = CATEGORY_COLOURS[doc.category] ?? CATEGORY_COLOURS.other;
  const categoryIcon = CATEGORY_ICONS[doc.category] ?? <File className="h-4 w-4" />;
  const categoryLabel = DOCUMENT_CATEGORY_LABELS[doc.category] ?? doc.category;
  const expiryStatus = getExpiryStatus(doc.expiry_date);
  const owner = doc.owner_name ?? (doc.property_id ? "Property" : "Office");

  return (
    <motion.div
      layout
      variants={fadeUp}
      initial="initial"
      animate="animate"
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "group grid grid-cols-[auto_1fr_auto] gap-4 sm:grid-cols-[auto_1fr_auto_auto_auto] items-start sm:items-center px-5 py-4 hover:bg-stone-50/80 transition-colors",
        expiryStatus === "urgent" && "bg-red-50/30 hover:bg-red-50/50"
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "flex-shrink-0 h-9 w-9 rounded-lg flex items-center justify-center",
          categoryColour
        )}
      >
        {categoryIcon}
      </div>

      {/* Title + meta */}
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-charcoal-900 leading-snug">{doc.title}</p>
          {doc.is_verified && (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" aria-label="Verified" />
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              categoryColour
            )}
          >
            {categoryLabel}
          </span>
          <span className="text-xs text-charcoal-400">{owner}</span>
          {doc.issuing_authority && (
            <>
              <span className="text-charcoal-200">·</span>
              <span className="text-xs text-charcoal-400">{doc.issuing_authority}</span>
            </>
          )}
        </div>
      </div>

      {/* Issue date — hidden on mobile */}
      <div className="hidden sm:block text-right">
        <p className="haven-label mb-0.5">Issued</p>
        <p className="text-sm text-charcoal-600">
          {doc.issue_date
            ? formatDate(doc.issue_date, { day: "numeric", month: "short", year: "numeric" })
            : <span className="text-charcoal-400 italic">—</span>}
        </p>
      </div>

      {/* Expiry */}
      <div className="hidden sm:block text-right">
        <p className="haven-label mb-0.5">Expires</p>
        <ExpiryCell dateString={doc.expiry_date} />
      </div>

      {/* Expiry status badge */}
      <div className="hidden sm:flex items-center justify-end">
        {expiryStatus ? (
          <StatusBadge
            severity={expiryStatus}
            label={expiryStatus === "urgent" ? "Urgent" : expiryStatus === "warning" ? "Renew Soon" : "Valid"}
            size="sm"
          />
        ) : (
          <StatusBadge severity="neutral" label="No Expiry" size="sm" />
        )}
      </div>

      {/* Mobile: expiry only */}
      <div className="sm:hidden col-start-2 col-span-2">
        <ExpiryCell dateString={doc.expiry_date} />
      </div>
    </motion.div>
  );
}

function EmptyState({ category }: { category: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-stone-100 flex items-center justify-center text-charcoal-300 mb-4">
        <FileText className="h-7 w-7" />
      </div>
      <p className="text-sm font-semibold text-charcoal-700">No documents found</p>
      <p className="mt-1 text-sm text-charcoal-400">
        {category === "all"
          ? "No documents match your search."
          : `No ${category} documents on record.`}
      </p>
    </div>
  );
}

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<DocumentCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [uploadToast, setUploadToast] = useState(false);

  const urgentDocs = useMemo(
    () =>
      DOCUMENTS.filter((d) => {
        const s = getExpiryStatus(d.expiry_date);
        return s === "urgent";
      }),
    []
  );

  const warningDocs = useMemo(
    () =>
      DOCUMENTS.filter((d) => {
        const s = getExpiryStatus(d.expiry_date);
        return s === "warning";
      }),
    []
  );

  const attentionCount = urgentDocs.length + warningDocs.length;

  const filtered = useMemo(() => {
    return DOCUMENTS.filter((doc) => {
      const matchesCategory =
        activeCategory === "all" || doc.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        (doc.owner_name?.toLowerCase().includes(q) ?? false) ||
        (doc.issuing_authority?.toLowerCase().includes(q) ?? false) ||
        (doc.reference_number?.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleUpload = () => {
    setUploadToast(true);
    setTimeout(() => setUploadToast(false), 3500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ─── Header ─────────────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="haven-label mb-1">Secure Vault</p>
          <h1 className="haven-heading text-3xl text-charcoal-900">Documents</h1>
          <p className="mt-1 text-sm text-charcoal-400">
            {DOCUMENTS.length} documents · {urgentDocs.length} require attention
          </p>
        </div>
        <button
          onClick={handleUpload}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors shadow-haven-sm"
        >
          <Upload className="h-4 w-4" />
          Upload Document
        </button>
      </motion.div>

      {/* ─── Alert Banner ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {!alertDismissed && attentionCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-red-200 bg-red-50/70 px-5 py-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-800">
                    {attentionCount} document{attentionCount > 1 ? "s" : ""} require attention
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {urgentDocs.map((d) => (
                      <li key={d.id} className="flex items-center gap-1.5 text-xs text-red-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                        {d.title}
                        {d.expiry_date && (
                          <span className="text-red-500">
                            — expires{" "}
                            {formatDate(d.expiry_date, { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        )}
                      </li>
                    ))}
                    {warningDocs.map((d) => (
                      <li key={d.id} className="flex items-center gap-1.5 text-xs text-amber-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        {d.title}
                        {d.expiry_date && (
                          <span className="text-amber-600">
                            — expires{" "}
                            {formatDate(d.expiry_date, { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setAlertDismissed(true)}
                className="flex-shrink-0 p-1 rounded-md text-red-400 hover:text-red-700 hover:bg-red-100 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Search + Category Tabs ─────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="haven-card p-0 overflow-hidden"
      >
        {/* Search bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-stone-100">
          <Search className="h-4 w-4 text-charcoal-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by title, owner, authority or reference…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-charcoal-900 placeholder:text-charcoal-400 outline-none"
          />
          {search && (
            <button onClick={() => setSearch("")} className="text-charcoal-400 hover:text-charcoal-700 transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
          <span className="hidden sm:block text-xs text-charcoal-400">
            {filtered.length} of {DOCUMENTS.length}
          </span>
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-0 overflow-x-auto border-b border-stone-100 px-5">
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab.key === "all"
                ? DOCUMENTS.length
                : DOCUMENTS.filter((d) => d.category === tab.key).length;
            if (tab.key !== "all" && count === 0) return null;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
                  activeCategory === tab.key
                    ? "border-navy-700 text-navy-800"
                    : "border-transparent text-charcoal-500 hover:text-charcoal-800"
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
                    activeCategory === tab.key
                      ? "bg-navy-100 text-navy-700"
                      : "bg-stone-100 text-charcoal-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Column headers — desktop only */}
        <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-2.5 bg-stone-50/60 border-b border-stone-100">
          <div className="w-9" />
          <p className="haven-label">Document</p>
          <p className="haven-label text-right w-28">Issued</p>
          <p className="haven-label text-right w-36">Expires</p>
          <p className="haven-label text-right w-24">Status</p>
        </div>

        {/* Document rows */}
        <div className="divide-y divide-stone-100">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((doc: Document) => (
                <DocumentRow key={doc.id} doc={doc} />
              ))
            ) : (
              <EmptyState category={activeCategory} />
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-stone-50/40 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-charcoal-400">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Expires within 30 days
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Expires within 90 days
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Valid
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-charcoal-400">
            <Calendar className="h-3.5 w-3.5" />
            {filtered.length} document{filtered.length !== 1 ? "s" : ""}
          </div>
        </div>
      </motion.div>

      {/* ─── Upload toast ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {uploadToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-charcoal-900 px-5 py-3.5 shadow-haven-lg text-white"
          >
            <Upload className="h-4 w-4 text-gold-400" />
            <p className="text-sm font-medium">Document upload feature coming soon.</p>
            <button onClick={() => setUploadToast(false)} className="ml-2 text-white/60 hover:text-white transition-colors">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
