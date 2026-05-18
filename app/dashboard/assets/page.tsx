"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Watch,
  Palette,
  Car,
  Gem,
  Anchor,
  Wine,
  Package,
  ShieldCheck,
  ShieldOff,
  AlertTriangle,
  Plus,
  TrendingUp,
  TrendingDown,
  Calendar,
  MapPin,
} from "lucide-react";
import { ASSETS } from "@/data/seed";
import {
  cn,
  formatCurrency,
  formatDate,
  getDaysUntil,
  getExpiryStatus,
  ASSET_CATEGORY_LABELS,
} from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { AssetCategory } from "@/types";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } },
};

type FilterCategory = "all" | AssetCategory;

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  watch: <Watch className="h-4 w-4" />,
  art: <Palette className="h-4 w-4" />,
  vehicle: <Car className="h-4 w-4" />,
  jewellery: <Gem className="h-4 w-4" />,
  boat: <Anchor className="h-4 w-4" />,
  wine: <Wine className="h-4 w-4" />,
  property: <Package className="h-4 w-4" />,
  other: <Package className="h-4 w-4" />,
};

const FILTER_TABS: { key: FilterCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "watch", label: "Watches" },
  { key: "art", label: "Art" },
  { key: "vehicle", label: "Vehicles" },
  { key: "jewellery", label: "Jewellery" },
  { key: "boat", label: "Boats & Marine" },
  { key: "wine", label: "Wine & Spirits" },
];

export default function AssetsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filtered = activeFilter === "all"
    ? ASSETS
    : ASSETS.filter(a => a.category === activeFilter);

  const totalValue = ASSETS.reduce((sum, a) => sum + (a.current_valuation ?? 0), 0);
  const insuredCount = ASSETS.filter(a => a.insured).length;
  const uninsuredCount = ASSETS.filter(a => !a.insured).length;
  const attentionCount = ASSETS.filter(a => !a.insured).length;

  return (
    <div className="min-h-screen bg-ivory-100 px-6 py-8 lg:px-10">
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger}
        className="max-w-6xl mx-auto"
      >
        {/* Page Header */}
        <motion.div variants={fadeUp} className="flex items-start justify-between mb-6">
          <div>
            <p className="haven-label mb-1">Assets</p>
            <h1 className="haven-heading text-3xl">Collection Registry</h1>
            <p className="text-charcoal-400 mt-1 text-sm">
              {ASSETS.length} assets registered
            </p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-navy-600 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors shadow-haven-sm">
            <Plus className="h-4 w-4" />
            Add Asset
          </button>
        </motion.div>

        {/* Summary Strip */}
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7"
        >
          <div className="haven-card p-5">
            <p className="haven-label mb-1">Total Portfolio Value</p>
            <p className="font-serif text-2xl font-semibold text-charcoal-800">
              {formatCurrency(totalValue)}
            </p>
            <p className="text-xs text-charcoal-400 mt-1">Across {ASSETS.length} registered assets</p>
          </div>
          <div className="haven-card p-5">
            <p className="haven-label mb-1">Insurance Coverage</p>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-serif text-2xl font-semibold text-charcoal-800">{insuredCount}</span>
              <span className="text-sm text-charcoal-400">insured</span>
              <span className="mx-1 text-charcoal-200">/</span>
              <span className="font-serif text-2xl font-semibold text-red-600">{uninsuredCount}</span>
              <span className="text-sm text-charcoal-400">uninsured</span>
            </div>
          </div>
          <div className={cn(
            "haven-card p-5",
            attentionCount > 0 && "border-l-4 border-l-amber-400"
          )}>
            <p className="haven-label mb-1">Attention Required</p>
            <div className="flex items-center gap-2 mt-1">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-medium text-charcoal-700">
                {attentionCount} asset{attentionCount !== 1 ? "s" : ""} require{attentionCount === 1 ? "s" : ""} attention
              </span>
            </div>
            <p className="text-xs text-charcoal-400 mt-1">Wine collection — no insurance policy on record</p>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div variants={fadeUp} className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors",
                activeFilter === tab.key
                  ? "bg-navy-600 text-white shadow-haven-sm"
                  : "text-charcoal-500 hover:bg-stone-100 hover:text-charcoal-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Asset Grid */}
        <motion.div
          layout
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((asset, i) => {
              const isUninsured = !asset.insured;
              const expiryStatus = getExpiryStatus(asset.insurance_expires);
              const appreciation =
                asset.purchase_price && asset.current_valuation
                  ? asset.current_valuation - asset.purchase_price
                  : null;
              const appreciationPct =
                appreciation !== null && asset.purchase_price
                  ? (appreciation / asset.purchase_price) * 100
                  : null;

              return (
                <motion.div
                  key={asset.id}
                  layout
                  variants={fadeUp}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "haven-card haven-card-hover p-6",
                    isUninsured && "border-2 border-amber-300 ring-1 ring-amber-200"
                  )}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
                        isUninsured ? "bg-amber-50 text-amber-600" : "bg-navy-50 text-navy-600"
                      )}>
                        {CATEGORY_ICONS[asset.category] ?? <Package className="h-4 w-4" />}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-charcoal-800 leading-tight">{asset.name}</h3>
                        {asset.make_model && (
                          <p className="text-xs text-charcoal-400 mt-0.5">{asset.make_model}</p>
                        )}
                        {asset.year && !asset.make_model && (
                          <p className="text-xs text-charcoal-400 mt-0.5">{asset.year}</p>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-navy-50 text-navy-700 flex-shrink-0">
                      {CATEGORY_ICONS[asset.category]}
                      {ASSET_CATEGORY_LABELS[asset.category]}
                    </span>
                  </div>

                  {/* Valuation */}
                  <div className="bg-stone-50 rounded-xl p-3.5 mb-4">
                    <p className="text-xs text-charcoal-400 mb-0.5">Current Valuation</p>
                    <p className="font-serif text-xl font-semibold text-charcoal-800">
                      {asset.current_valuation ? formatCurrency(asset.current_valuation) : "—"}
                    </p>
                    {appreciation !== null && appreciationPct !== null && (
                      <div className={cn(
                        "flex items-center gap-1 mt-1.5 text-xs font-medium",
                        appreciation >= 0 ? "text-emerald-600" : "text-red-500"
                      )}>
                        {appreciation >= 0 ? (
                          <TrendingUp className="h-3.5 w-3.5" />
                        ) : (
                          <TrendingDown className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {appreciation >= 0 ? "+" : ""}{formatCurrency(appreciation)} ({appreciationPct >= 0 ? "+" : ""}{appreciationPct.toFixed(0)}%)
                        </span>
                        <span className="text-charcoal-400 font-normal ml-0.5">vs purchase</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-2.5">
                    {/* Insurance Status */}
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs text-charcoal-400 mt-0.5">Insurance</span>
                      {asset.insured ? (
                        <div className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                            <span className="text-xs font-medium text-emerald-700">{asset.insurer}</span>
                          </div>
                          {asset.insurance_expires && (
                            <p className={cn(
                              "text-xs mt-0.5",
                              expiryStatus === "urgent" ? "text-red-600 font-medium" :
                              expiryStatus === "warning" ? "text-amber-600" :
                              "text-charcoal-400"
                            )}>
                              Exp {formatDate(asset.insurance_expires)}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <ShieldOff className="h-3.5 w-3.5 text-red-500" />
                          <span className="text-xs font-medium text-red-600">No insurance policy on record</span>
                        </div>
                      )}
                    </div>

                    {/* Storage */}
                    {asset.storage_location && (
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs text-charcoal-400">Location</span>
                        <div className="flex items-center gap-1 text-right">
                          <MapPin className="h-3 w-3 text-charcoal-300 flex-shrink-0" />
                          <span className="text-xs text-charcoal-600">{asset.storage_location}</span>
                        </div>
                      </div>
                    )}

                    {/* Last Valued */}
                    {asset.last_valued_date && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-charcoal-400">Last valued</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-charcoal-300" />
                          <span className="text-xs text-charcoal-600">{formatDate(asset.last_valued_date)}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Warning banner for uninsured */}
                  {isUninsured && (
                    <div className="mt-4 pt-4 border-t border-amber-200">
                      <div className="flex items-start gap-2 bg-amber-50 rounded-lg px-3 py-2.5">
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-700 font-medium">
                          This asset is not covered by any insurance policy. Consider adding specialist cover.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            variants={fadeUp}
            className="text-center py-16 text-charcoal-400"
          >
            <Package className="h-10 w-10 mx-auto mb-3 text-stone-300" />
            <p className="text-sm">No assets in this category</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
