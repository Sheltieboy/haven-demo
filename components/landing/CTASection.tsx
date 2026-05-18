"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="rounded-3xl border border-navy-200/60 bg-gradient-to-b from-navy-800 to-navy-900 p-12 lg:p-16 shadow-haven-xl">
            <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-ivory-50 mb-5">
              Ready to bring order to your private life?
            </h2>
            <p className="text-lg text-ivory-200/70 max-w-xl mx-auto leading-relaxed mb-10">
              Haven accepts clients by invitation and application only. Request
              access to speak with our team about your requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ivory-50 px-7 py-3.5 text-base font-medium text-navy-800 hover:bg-white transition-all duration-200 shadow-haven-md group"
              >
                View Interactive Demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-ivory-50/20 bg-ivory-50/10 px-7 py-3.5 text-base font-medium text-ivory-100 hover:bg-ivory-50/20 transition-all duration-200">
                <Mail className="h-4 w-4" />
                Request Private Access
              </button>
            </div>

            <p className="text-xs text-ivory-200/40 mt-8">
              Onboarding by appointment only. Private consultation included with all plans.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
