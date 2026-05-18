"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, FolderOpen, Users, Clock } from "lucide-react";

const PROBLEMS = [
  {
    icon: FolderOpen,
    title: "Documents scattered across folders, email threads and law firms",
    description: "When you need a document, finding it is a minor crisis.",
  },
  {
    icon: AlertTriangle,
    title: "Insurance and passport expiries discovered at the worst moments",
    description: "At the airport. Before a major trip. During an emergency.",
  },
  {
    icon: Users,
    title: "Staff coordination through WhatsApp chains and text messages",
    description: "No audit trail. No accountability. No oversight.",
  },
  {
    icon: Clock,
    title: "Your PA carrying institutional knowledge in their head",
    description: "What happens when they are unavailable? Or when they leave?",
  },
];

export function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="py-24 bg-charcoal-900 text-ivory-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-ivory-300/60 mb-4">
              The problem
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-ivory-50 mb-6 leading-[1.12]">
              Complexity is the true cost of a privileged life.
            </h2>
            <p className="text-lg text-ivory-200/70 leading-relaxed mb-8">
              Multiple properties, international travel, a household of staff,
              complex legal and financial structures — managed through a
              patchwork of spreadsheets, shared drives and WhatsApp groups.
            </p>
            <p className="text-base text-ivory-200/60 leading-relaxed">
              Haven replaces the chaos with one calm, intelligent system.
            </p>
          </motion.div>

          {/* Right */}
          <div className="space-y-4">
            {PROBLEMS.map((problem, i) => {
              const Icon = problem.icon;
              return (
                <motion.div
                  key={problem.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 rounded-xl border border-charcoal-700 bg-charcoal-800/60 p-5"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex rounded-lg bg-charcoal-700/60 p-2.5">
                      <Icon className="h-4 w-4 text-ivory-300/70" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ivory-100 mb-1">{problem.title}</p>
                    <p className="text-xs text-ivory-200/50 leading-relaxed">{problem.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
