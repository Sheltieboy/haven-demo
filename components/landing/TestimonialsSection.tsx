"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Haven has transformed how we manage the family office. What used to require three people and constant chasing is now simply… organised. The expiry alerts alone have saved us from serious problems.",
    author: "Private client",
    role: "Principal, Family Office — London",
    initials: "EC",
  },
  {
    quote:
      "As a PA managing five properties across four countries, I've tried every tool available. Nothing comes close to the clarity Haven provides. My principals feel informed and in control. I feel confident.",
    author: "Senior PA",
    role: "Private Assistant — Mayfair",
    initials: "MR",
  },
  {
    quote:
      "The travel brief feature alone justifies the subscription. What took my assistant two days to compile now takes thirty seconds. The document it produces is genuinely impressive.",
    author: "Private client",
    role: "Principal, UHNW — Geneva",
    initials: "TP",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="py-24 lg:py-32 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="haven-label mb-4">Client perspectives</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-charcoal-900">
            Trusted by those who value discretion
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="rounded-2xl border border-stone-200 bg-white p-8 flex flex-col"
            >
              {/* Quote mark */}
              <div className="font-serif text-5xl text-stone-200 leading-none mb-4 select-none">"</div>

              <p className="text-sm text-charcoal-600 leading-relaxed flex-1 mb-8">
                {t.quote}
              </p>

              <div className="flex items-center gap-3 pt-6 border-t border-stone-100">
                <div className="h-9 w-9 rounded-full bg-navy-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-navy-700">{t.initials}</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-charcoal-700">{t.author}</p>
                  <p className="text-xs text-charcoal-400 mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
