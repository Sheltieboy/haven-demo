"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Eye, Lock, Server, UserCheck, FileKey } from "lucide-react";

const SECURITY_FEATURES = [
  {
    icon: Lock,
    title: "End-to-end encryption",
    description: "All sensitive documents and vault contents are encrypted at rest and in transit.",
  },
  {
    icon: Eye,
    title: "Zero data selling",
    description: "Your information is yours. We never share, sell or use your data for advertising.",
  },
  {
    icon: UserCheck,
    title: "Role-based access control",
    description: "Granular permissions ensure each team member sees only what they need.",
  },
  {
    icon: Server,
    title: "Secure infrastructure",
    description: "Built on enterprise-grade infrastructure with SOC 2 compliant hosting.",
  },
  {
    icon: FileKey,
    title: "Audit logging",
    description: "Every action is logged. Full visibility of who accessed what and when.",
  },
  {
    icon: Shield,
    title: "Family office grade",
    description: "Security standards appropriate for principals, family offices and UHNW individuals.",
  },
];

export function SecuritySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="security" className="py-24 lg:py-32 bg-navy-900 text-ivory-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-navy-600/60 bg-navy-800/60 px-3 py-1 mb-6">
            <Shield className="h-3.5 w-3.5 text-ivory-300" />
            <span className="text-xs font-medium text-ivory-300 tracking-wide">Security & Privacy</span>
          </div>

          <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-ivory-50 mb-5">
            Discretion is not optional.
          </h2>
          <p className="text-lg text-ivory-200/70 max-w-2xl mx-auto leading-relaxed">
            Haven was designed from the ground up for clients who require the
            highest standards of privacy, security and confidentiality.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECURITY_FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-xl border border-navy-700/60 bg-navy-800/40 p-6 hover:border-navy-600/80 hover:bg-navy-800/60 transition-all duration-300"
              >
                <div className="inline-flex rounded-lg bg-navy-700/60 border border-navy-600/40 p-2.5 mb-4">
                  <Icon className="h-5 w-5 text-ivory-200" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium text-ivory-100 mb-2 text-sm">{feature.title}</h3>
                <p className="text-xs text-ivory-200/55 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Certification badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-14 pt-10 border-t border-navy-700/50"
        >
          {["GDPR Compliant", "SOC 2 Infrastructure", "ISO 27001 Ready", "UK NCSC Guidelines"].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 rounded-lg border border-navy-700/40 bg-navy-800/30 px-4 py-2"
            >
              <Shield className="h-3.5 w-3.5 text-ivory-300/60" />
              <span className="text-xs font-medium text-ivory-200/70">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
