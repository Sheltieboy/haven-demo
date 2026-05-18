"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Home,
  FileText,
  Users,
  Plane,
  Gem,
  Lock,
  Zap,
  Shield,
} from "lucide-react";

const FEATURES = [
  {
    icon: Home,
    title: "Property Management",
    description:
      "Oversee every residence. Track maintenance, insurance, staff, utilities and service history across all properties worldwide.",
    colour: "text-navy-600",
    bg: "bg-navy-50",
    border: "border-navy-100",
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description:
      "Store passports, legal documents, insurance and tax records with automatic expiry alerts and AI-powered summaries.",
    colour: "text-charcoal-600",
    bg: "bg-stone-50",
    border: "border-stone-200",
  },
  {
    icon: Users,
    title: "Staff Coordination",
    description:
      "Manage PAs, estate managers, drivers, household staff and contractors. Control access, assign properties and track activity.",
    colour: "text-navy-600",
    bg: "bg-navy-50",
    border: "border-navy-100",
  },
  {
    icon: Plane,
    title: "Travel Briefings",
    description:
      "Generate comprehensive travel briefs. Passports, flights, hotels, transport, medical notes and local contacts — in one elegant document.",
    colour: "text-charcoal-600",
    bg: "bg-stone-50",
    border: "border-stone-200",
  },
  {
    icon: Gem,
    title: "Asset Registry",
    description:
      "Catalogue watches, art, vehicles, jewellery and wine collections. Track valuations, insurance and provenance over time.",
    colour: "text-gold-600",
    bg: "bg-gold-50/60",
    border: "border-gold-100",
  },
  {
    icon: Lock,
    title: "The Vault",
    description:
      "A discreet, encrypted space for emergency contacts, executor instructions, digital access and family legacy planning.",
    colour: "text-navy-700",
    bg: "bg-navy-50",
    border: "border-navy-100",
  },
  {
    icon: Zap,
    title: "AI Concierge",
    description:
      "Proactive intelligence that notices expiring documents, flags risks and surfaces what needs attention — before you ask.",
    colour: "text-charcoal-600",
    bg: "bg-stone-50",
    border: "border-stone-200",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description:
      "Precise control over who sees what. Principals, PAs, estate managers and advisors each see only what they need.",
    colour: "text-navy-600",
    bg: "bg-navy-50",
    border: "border-navy-100",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group rounded-2xl border border-stone-200 bg-white p-6 hover:border-stone-300 hover:shadow-haven-md transition-all duration-300"
    >
      <div
        className={`inline-flex rounded-xl border p-2.5 mb-4 ${feature.bg} ${feature.border}`}
      >
        <Icon className={`h-5 w-5 ${feature.colour}`} strokeWidth={1.5} />
      </div>

      <h3 className="font-serif text-lg font-medium text-charcoal-800 mb-2 group-hover:text-navy-800 transition-colors">
        {feature.title}
      </h3>

      <p className="text-sm text-charcoal-500 leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
}

export function FeaturesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="features" className="py-24 lg:py-32 bg-ivory-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="haven-label mb-4">What Haven manages</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-charcoal-900 mb-5">
            Every dimension of your private life
          </h2>
          <p className="text-lg text-charcoal-500 max-w-2xl mx-auto leading-relaxed">
            From a single passport expiry to coordinating staff across four
            continents — Haven provides complete operational oversight with
            nothing left to chance.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
