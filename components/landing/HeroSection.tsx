"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Lock } from "lucide-react";

const FLOATING_ALERTS = [
  {
    id: 1,
    severity: "urgent",
    text: "Sophia's passport expires before August travel",
    delay: 0,
  },
  {
    id: 2,
    severity: "warning",
    text: "Cyprus Villa insurance renews in 16 days",
    delay: 0.15,
  },
  {
    id: 3,
    severity: "ok",
    text: "Driver confirmed for Heathrow pickup",
    delay: 0.3,
  },
  {
    id: 4,
    severity: "info",
    text: "Dubai travel brief ready for review",
    delay: 0.45,
  },
];

const SEVERITY_STYLES: Record<string, string> = {
  urgent: "border-red-200 bg-red-50/90",
  warning: "border-amber-200 bg-amber-50/90",
  ok: "border-emerald-200 bg-emerald-50/90",
  info: "border-blue-200 bg-blue-50/90",
};

const SEVERITY_DOT: Record<string, string> = {
  urgent: "bg-red-500",
  warning: "bg-amber-500",
  ok: "bg-emerald-500",
  info: "bg-blue-500",
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ivory-100 flex flex-col justify-center pt-24 pb-16">
      {/* Subtle background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-stone-100/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-navy-50/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-200/60 bg-navy-50/60 px-3 py-1 mb-8">
              <Shield className="h-3.5 w-3.5 text-navy-600" />
              <span className="text-xs font-medium text-navy-700 tracking-wide">
                Private Client Operating System
              </span>
            </div>

            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.08] tracking-tight text-charcoal-900 mb-6">
              Your private life,{" "}
              <em className="not-italic text-navy-700">finally</em>{" "}
              organised.
            </h1>

            <p className="text-lg lg:text-xl text-charcoal-500 leading-relaxed mb-10 max-w-lg">
              Haven brings properties, staff, documents, travel, assets and
              family operations into one calm, secure command centre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-700 px-6 py-3.5 text-base font-medium text-ivory-50 hover:bg-navy-800 transition-all duration-200 shadow-haven-md hover:shadow-haven-lg group"
              >
                View Interactive Demo
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white/80 px-6 py-3.5 text-base font-medium text-charcoal-700 hover:bg-white hover:border-stone-400 transition-all duration-200"
              >
                <Lock className="h-4 w-4 text-charcoal-400" />
                Request Private Access
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6 mt-10 text-xs text-charcoal-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-1 w-1 rounded-full bg-emerald-500" />
                Bank-grade encryption
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-1 w-1 rounded-full bg-emerald-500" />
                GDPR compliant
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-1 w-1 rounded-full bg-emerald-500" />
                No data selling
              </span>
            </div>
          </motion.div>

          {/* Right: floating UI preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:block"
          >
            {/* Main card */}
            <div className="relative rounded-2xl border border-stone-200 bg-white shadow-haven-xl overflow-hidden">
              {/* Card header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-100 bg-ivory-50">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-stone-200" />
                  <span className="h-3 w-3 rounded-full bg-stone-200" />
                  <span className="h-3 w-3 rounded-full bg-stone-200" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="mx-auto h-5 w-48 rounded-md bg-stone-100 flex items-center justify-center">
                    <span className="text-xs text-charcoal-400 font-medium">haven.app · Command Centre</span>
                  </div>
                </div>
              </div>

              {/* Dashboard preview */}
              <div className="p-5 bg-ivory-50">
                <div className="mb-4">
                  <p className="text-xs haven-label mb-3">Today's Priorities</p>
                  <div className="space-y-2">
                    {FLOATING_ALERTS.map((alert) => (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + alert.delay, duration: 0.4 }}
                        className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 ${SEVERITY_STYLES[alert.severity]}`}
                      >
                        <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${SEVERITY_DOT[alert.severity]}`} />
                        <p className="text-xs text-charcoal-700 leading-relaxed">{alert.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Property grid preview */}
                <p className="text-xs haven-label mb-3">Properties</p>
                <div className="grid grid-cols-2 gap-2">
                  {["Mayfair Residence", "Cyprus Villa", "Swiss Chalet", "Dubai Apartment"].map((name, i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + i * 0.08 }}
                      className="rounded-lg border border-stone-200 bg-white p-3"
                    >
                      <div className="h-12 rounded-md bg-gradient-to-br from-stone-100 to-stone-200 mb-2" />
                      <p className="text-xs font-medium text-charcoal-700 truncate">{name}</p>
                      <p className="text-xs text-charcoal-400 mt-0.5">
                        {i === 0 ? "London, UK" : i === 1 ? "Limassol, CY" : i === 2 ? "Verbier, CH" : "Dubai, UAE"}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating stat chips */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.4 }}
              className="absolute -bottom-4 -left-6 rounded-xl border border-stone-200 bg-white shadow-haven-lg px-4 py-3"
            >
              <p className="text-xs haven-label">Total Asset Value</p>
              <p className="text-lg font-serif font-medium text-charcoal-800 mt-0.5">£32.4M</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.35, duration: 0.4 }}
              className="absolute -top-4 -right-4 rounded-xl border border-stone-200 bg-white shadow-haven-lg px-4 py-3"
            >
              <p className="text-xs haven-label">Active Properties</p>
              <p className="text-lg font-serif font-medium text-charcoal-800 mt-0.5">4 residences</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-xs text-charcoal-400 tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-5 w-px bg-gradient-to-b from-charcoal-300 to-transparent"
        />
      </motion.div>
    </section>
  );
}
