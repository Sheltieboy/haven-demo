"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plane,
  MapPin,
  Users,
  Hotel,
  Car,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  X,
  Download,
  FileText,
  Phone,
  Heart,
  CloudSun,
  ListChecks,
  Plus,
} from "lucide-react";
import { TRIPS, FAMILY_OFFICE } from "@/data/seed";
import { cn, formatDate, initials } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Trip, TripStatus } from "@/types";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const STATUS_MAP: Record<TripStatus, { severity: "ok" | "info" | "neutral" | "warning" | "urgent"; label: string }> = {
  confirmed: { severity: "ok", label: "Confirmed" },
  planning: { severity: "info", label: "Planning" },
  active: { severity: "ok", label: "Active" },
  completed: { severity: "neutral", label: "Completed" },
  cancelled: { severity: "neutral", label: "Cancelled" },
};

const TRAVELLER_COLOURS = [
  "bg-navy-600 text-white",
  "bg-gold-500 text-white",
  "bg-navy-300 text-navy-800",
  "bg-stone-400 text-charcoal-800",
];

function TravellerAvatars({ travellers }: { travellers: string[] }) {
  return (
    <div className="flex -space-x-2">
      {travellers.slice(0, 4).map((name, i) => (
        <div
          key={name}
          className={cn(
            "h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold ring-2 ring-ivory-100",
            TRAVELLER_COLOURS[i % TRAVELLER_COLOURS.length]
          )}
          title={name}
        >
          {initials(name)}
        </div>
      ))}
      {travellers.length > 4 && (
        <div className="h-8 w-8 rounded-full bg-stone-200 flex items-center justify-center text-xs font-medium text-charcoal-600 ring-2 ring-ivory-100">
          +{travellers.length - 4}
        </div>
      )}
    </div>
  );
}

function TravelBriefModal({
  trip,
  onClose,
  onExport,
}: {
  trip: Trip;
  onClose: () => void;
  onExport: () => void;
}) {
  const preparedDate = formatDate(new Date().toISOString());

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-charcoal-900/60 backdrop-blur-sm p-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl bg-ivory-100 rounded-2xl shadow-haven-xl overflow-hidden"
      >
        {/* Document Header */}
        <div className="bg-navy-700 px-8 py-7 text-white relative">
          <button
            onClick={onClose}
            className="absolute right-6 top-6 p-1.5 rounded-full hover:bg-navy-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <FileText className="h-5 w-5 text-gold-300" />
            </div>
            <div>
              <p className="text-navy-200 text-xs font-medium uppercase tracking-widest mb-1">
                Private Travel Brief
              </p>
              <h2 className="font-serif text-2xl font-semibold text-white">
                Dubai — August 2026 Travel Brief
              </h2>
              <p className="text-navy-200 text-sm mt-1">
                Prepared {preparedDate} · {FAMILY_OFFICE.name}
              </p>
            </div>
          </div>
        </div>

        {/* Document Body */}
        <div className="px-8 py-6 space-y-7">

          {/* Travellers & Documents */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-navy-500" />
              Travellers & Documents
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100">
              {[
                { name: "Edward Ashford", passport: "PA1234567", expiry: "12 Mar 2029", status: "ok" as const },
                { name: "Catherine Ashford", passport: "—", expiry: "—", status: "ok" as const },
                { name: "Sophia Ashford", passport: "PA7654321", expiry: "22 Jul 2026", status: "urgent" as const, note: "Expires before departure. Renewal required immediately." },
                { name: "James Ashford", passport: "PA9988776", expiry: "5 Nov 2028", status: "ok" as const },
              ].map(({ name, passport, expiry, status, note }) => (
                <div key={name} className="px-4 py-3 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-navy-100 flex items-center justify-center text-xs font-semibold text-navy-700">
                      {initials(name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-charcoal-800">{name}</p>
                      {note && (
                        <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
                          <AlertTriangle className="h-3 w-3" />
                          {note}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-charcoal-500">Passport {passport}</p>
                    <div className="flex items-center justify-end gap-1.5 mt-0.5">
                      <span className={cn(
                        "text-xs",
                        status === "urgent" ? "text-red-600 font-semibold" : "text-charcoal-500"
                      )}>
                        Exp {expiry}
                      </span>
                      {status === "urgent" && <AlertTriangle className="h-3.5 w-3.5 text-red-500" />}
                      {status === "ok" && expiry !== "—" && <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Flights */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Plane className="h-4 w-4 text-navy-500" />
              Flights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white rounded-xl border border-stone-200 p-4">
                <p className="text-xs font-medium text-charcoal-400 uppercase tracking-wide mb-2">Outbound</p>
                <p className="text-sm font-semibold text-charcoal-800">BA107</p>
                <p className="text-sm text-charcoal-600 mt-0.5">LHR → DXB</p>
                <p className="text-xs text-charcoal-400 mt-1">2 August 2026 · 08:15 depart · Terminal 5</p>
              </div>
              <div className="bg-white rounded-xl border border-stone-200 p-4">
                <p className="text-xs font-medium text-charcoal-400 uppercase tracking-wide mb-2">Return</p>
                <p className="text-sm font-semibold text-charcoal-800">BA108</p>
                <p className="text-sm text-charcoal-600 mt-0.5">DXB → LHR</p>
                <p className="text-xs text-charcoal-400 mt-1">16 August 2026 · 23:55 depart · Terminal 3</p>
              </div>
            </div>
          </section>

          {/* Accommodation */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Hotel className="h-4 w-4 text-navy-500" />
              Accommodation
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-charcoal-800">One&amp;Only The Palm</p>
                  <p className="text-xs text-charcoal-500 mt-0.5">Palm Jumeirah, Dubai · 14 nights</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-charcoal-400">Confirmation</p>
                  <p className="text-xs font-medium text-charcoal-700">OO-2026-44821</p>
                </div>
              </div>
            </div>
          </section>

          {/* Ground Transport */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Car className="h-4 w-4 text-navy-500" />
              Ground Transport
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 p-4 flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-charcoal-800">Private driver confirmed</p>
                <p className="text-xs text-charcoal-500 mt-0.5">Meet &amp; greet at DXB Arrivals · +971 55 100 2233</p>
              </div>
            </div>
          </section>

          {/* Local Contacts */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Phone className="h-4 w-4 text-navy-500" />
              Local Contacts
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100">
              {[
                { label: "British Embassy Dubai", value: "+971 4 309 4444" },
                { label: "Emergency Services (UAE)", value: "999" },
                { label: "One&Only Guest Services", value: "+971 4 440 1010" },
                { label: "Private Driver (Ahmad Al Farsi)", value: "+971 55 100 2233" },
                { label: "AXA Assistance (Travel Insurance)", value: "+44 800 072 6880" },
              ].map(({ label, value }) => (
                <div key={label} className="px-4 py-2.5 flex items-center justify-between">
                  <span className="text-sm text-charcoal-600">{label}</span>
                  <span className="text-sm font-medium text-charcoal-800">{value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Medical Notes */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <Heart className="h-4 w-4 text-navy-500" />
              Medical Notes
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100">
              {[
                { name: "Sophia Ashford", note: "Nut allergy — Epipen carried at all times. All restaurant pre-orders must confirm allergen-free preparation." },
                { name: "Catherine Ashford", note: "Penicillin allergy (severe). Inform hotel medical team on arrival." },
              ].map(({ name, note }) => (
                <div key={name} className="px-4 py-3">
                  <p className="text-sm font-medium text-charcoal-800">{name}</p>
                  <p className="text-xs text-charcoal-500 mt-0.5">{note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Weather */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <CloudSun className="h-4 w-4 text-navy-500" />
              Weather Advisory
            </h3>
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-4">
              <p className="text-sm text-charcoal-700">
                August average temperature in Dubai is <strong>42°C</strong> with high humidity. Outdoor activities
                are best planned for early morning (before 9am) or evening (after 7pm). Indoor activities, spa, and
                resort amenities are recommended during midday hours.
              </p>
            </div>
          </section>

          {/* Document Checklist */}
          <section>
            <h3 className="haven-label mb-3 flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-navy-500" />
              Document Pack Checklist
            </h3>
            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100">
              {[
                { item: "Passports — all 4 family members", status: "urgent", note: "Sophia renewal required" },
                { item: "Travel insurance documents", status: "ok", note: "" },
                { item: "Hotel confirmation (OO-2026-44821)", status: "ok", note: "" },
                { item: "Flight booking confirmations", status: "ok", note: "" },
                { item: "Medical cards / allergy documentation", status: "ok", note: "" },
                { item: "UAE entry requirements checked", status: "ok", note: "No visa required for UK passport holders" },
                { item: "Emergency contacts printed copy", status: "ok", note: "" },
              ].map(({ item, status, note }) => (
                <div key={item} className="px-4 py-2.5 flex items-start gap-3">
                  {status === "ok" ? (
                    <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className={cn("text-sm", status === "urgent" ? "text-red-700 font-medium" : "text-charcoal-700")}>{item}</span>
                    {note && <p className="text-xs text-charcoal-400 mt-0.5">{note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-stone-100 border-t border-stone-200 flex items-center justify-between">
          <p className="text-xs text-charcoal-400">
            Confidential — {FAMILY_OFFICE.name}
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-charcoal-600 hover:text-charcoal-800 transition-colors"
            >
              Close
            </button>
            <button
              onClick={onExport}
              className="flex items-center gap-2 px-5 py-2 bg-navy-600 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export Brief
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function TripCard({
  trip,
  index,
  onGenerateBrief,
}: {
  trip: Trip;
  index: number;
  onGenerateBrief?: () => void;
}) {
  const status = STATUS_MAP[trip.status];

  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "haven-card haven-card-hover p-6",
        trip.id === "trip_001" && trip.status === "confirmed" && "ring-1 ring-navy-200"
      )}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0">
            <Plane className="h-5 w-5 text-navy-600" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal-800 leading-tight">
              {trip.destination_city}
            </h3>
            <p className="text-sm text-charcoal-400 flex items-center gap-1 mt-0.5">
              <MapPin className="h-3.5 w-3.5" />
              {trip.destination_country}
            </p>
          </div>
        </div>
        <StatusBadge severity={status.severity} label={status.label} />
      </div>

      {/* Dates */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <Clock className="h-4 w-4 text-charcoal-400" />
        <span className="text-charcoal-600">
          {formatDate(trip.departure_date, { day: "numeric", month: "short" })}
          {" — "}
          {formatDate(trip.return_date)}
        </span>
      </div>

      {/* Travellers */}
      {trip.travellers.length > 0 && (
        <div className="flex items-center justify-between mb-4">
          <TravellerAvatars travellers={trip.travellers} />
          <span className="text-xs text-charcoal-400">
            {trip.travellers.length} traveller{trip.travellers.length > 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* Details Grid */}
      <div className="space-y-2 mb-5">
        {trip.hotel_name && (
          <div className="flex items-center gap-2 text-sm">
            <Hotel className="h-4 w-4 text-charcoal-300 flex-shrink-0" />
            <span className="text-charcoal-600">{trip.hotel_name}</span>
            {trip.hotel_confirmation && (
              <span className="text-xs text-charcoal-400 ml-auto">Ref: {trip.hotel_confirmation}</span>
            )}
          </div>
        )}
        {trip.flight_outbound && (
          <div className="flex items-start gap-2 text-sm">
            <Plane className="h-4 w-4 text-charcoal-300 flex-shrink-0 mt-0.5 rotate-45" />
            <span className="text-charcoal-600">{trip.flight_outbound}</span>
          </div>
        )}
        {trip.flight_return && (
          <div className="flex items-start gap-2 text-sm">
            <Plane className="h-4 w-4 text-charcoal-300 flex-shrink-0 mt-0.5 -rotate-45" />
            <span className="text-charcoal-600">{trip.flight_return}</span>
          </div>
        )}
        {trip.driver_arranged !== undefined && (
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4 text-charcoal-300 flex-shrink-0" />
            <span
              className={cn(
                "text-xs px-2 py-0.5 rounded-full font-medium",
                trip.driver_arranged
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-stone-100 text-charcoal-500"
              )}
            >
              {trip.driver_arranged ? "Driver confirmed" : "Driver not arranged"}
            </span>
          </div>
        )}
        {trip.visa_required === false && (
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-charcoal-300 flex-shrink-0" />
            <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-emerald-50 text-emerald-700">
              No visa required
            </span>
          </div>
        )}
        {trip.notes && (
          <div className="flex items-start gap-2 mt-1">
            <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="text-xs text-amber-700">{trip.notes}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      {onGenerateBrief && (
        <div className="pt-4 border-t border-stone-200">
          <button
            onClick={onGenerateBrief}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-600 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors"
          >
            <FileText className="h-4 w-4" />
            Generate Travel Brief
          </button>
        </div>
      )}

      {trip.status === "planning" && (
        <div className="pt-4 border-t border-stone-200">
          <div className="flex items-center gap-2 text-xs text-charcoal-400">
            <Clock className="h-3.5 w-3.5" />
            <span>Trip in planning — details to be confirmed</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function TravelPage() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [exportToast, setExportToast] = useState(false);

  const handleExport = () => {
    setBriefOpen(false);
    setExportToast(true);
    setTimeout(() => setExportToast(false), 3500);
  };

  return (
    <div className="min-h-screen bg-ivory-100 px-6 py-8 lg:px-10">
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger}
        className="max-w-5xl mx-auto"
      >
        {/* Page Header */}
        <motion.div variants={fadeUp} className="flex items-start justify-between mb-8">
          <div>
            <p className="haven-label mb-1">Travel</p>
            <h1 className="haven-heading text-3xl">Travel Management</h1>
            <p className="text-charcoal-400 mt-1 text-sm">
              {TRIPS.length} trips · {TRIPS.filter(t => t.status === "confirmed").length} confirmed
            </p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-navy-600 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors shadow-haven-sm">
            <Plus className="h-4 w-4" />
            Create Trip Brief
          </button>
        </motion.div>

        {/* Trip Cards */}
        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {TRIPS.map((trip, i) => (
            <TripCard
              key={trip.id}
              trip={trip}
              index={i}
              onGenerateBrief={trip.id === "trip_001" ? () => setBriefOpen(true) : undefined}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Travel Brief Modal */}
      <AnimatePresence>
        {briefOpen && (
          <TravelBriefModal
            trip={TRIPS[0]}
            onClose={() => setBriefOpen(false)}
            onExport={handleExport}
          />
        )}
      </AnimatePresence>

      {/* Export Toast */}
      <AnimatePresence>
        {exportToast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-charcoal-800 text-white px-5 py-3.5 rounded-xl shadow-haven-lg"
          >
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium">Travel brief exported</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
