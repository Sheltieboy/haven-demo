"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import { usePathname } from "next/navigation";

const PAGE_TITLES: Record<string, { title: string; subtitle?: string }> = {
  "/dashboard": { title: "Command Centre", subtitle: "The Ashford Family Office" },
  "/dashboard/properties": { title: "Properties", subtitle: "4 residences worldwide" },
  "/dashboard/documents": { title: "Documents", subtitle: "Secure document vault" },
  "/dashboard/staff": { title: "Staff", subtitle: "Household & estate team" },
  "/dashboard/travel": { title: "Travel", subtitle: "Upcoming trips and briefings" },
  "/dashboard/assets": { title: "Assets", subtitle: "Portfolio registry" },
  "/dashboard/vault": { title: "Vault", subtitle: "Secure private records" },
  "/dashboard/concierge": { title: "AI Concierge", subtitle: "Intelligent coordination" },
  "/dashboard/settings": { title: "Settings", subtitle: "Account & preferences" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Match the most specific path
  const pageKey =
    Object.keys(PAGE_TITLES)
      .filter((k) => pathname.startsWith(k))
      .sort((a, b) => b.length - a.length)[0] ?? "/dashboard";

  const { title, subtitle } = PAGE_TITLES[pageKey] ?? {
    title: "Haven",
    subtitle: undefined,
  };

  return (
    <div className="flex h-screen bg-ivory-100 overflow-hidden">
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar
          title={title}
          subtitle={subtitle}
          onMobileMenuToggle={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
