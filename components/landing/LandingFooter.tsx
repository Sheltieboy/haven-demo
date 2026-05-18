import Link from "next/link";
import { HavenLogo } from "@/components/shared/HavenLogo";

export function LandingFooter() {
  return (
    <footer className="border-t border-stone-200 bg-ivory-100 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <HavenLogo size="sm" />
            <p className="mt-3 text-xs text-charcoal-400 max-w-xs leading-relaxed">
              A private client operating system for properties, staff, documents,
              travel and family operations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-4">
            <div>
              <p className="haven-label mb-3">Product</p>
              <ul className="space-y-2">
                {["Features", "Security", "Pricing"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-xs text-charcoal-500 hover:text-charcoal-800 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="haven-label mb-3">Access</p>
              <ul className="space-y-2">
                {[
                  { label: "Sign In", href: "/login" },
                  { label: "Demo", href: "/dashboard" },
                  { label: "Request Access", href: "#pricing" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-xs text-charcoal-500 hover:text-charcoal-800 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="haven-label mb-3">Legal</p>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-charcoal-500 hover:text-charcoal-800 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-charcoal-400">
            © {new Date().getFullYear()} Haven. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs text-charcoal-400">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
