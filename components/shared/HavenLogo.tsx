"use client";

import { cn } from "@/lib/utils";

interface HavenLogoProps {
  className?: string;
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function HavenLogo({ className, variant = "default", size = "md" }: HavenLogoProps) {
  const textColor =
    variant === "light" ? "text-ivory-100" : variant === "dark" ? "text-navy-900" : "text-charcoal-800";
  const markColor =
    variant === "light" ? "#FAF8F3" : variant === "dark" ? "#0A1838" : "#1E3A7E";

  const sizes = {
    sm: { mark: 20, text: "text-lg" },
    md: { mark: 26, text: "text-xl" },
    lg: { mark: 36, text: "text-3xl" },
  };

  const s = sizes[size];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {/* Haven mark — a simple geometric crest */}
      <svg
        width={s.mark}
        height={s.mark}
        viewBox="0 0 26 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 2L23 8V18L13 24L3 18V8L13 2Z"
          stroke={markColor}
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M13 6L19 10V16L13 20L7 16V10L13 6Z"
          fill={markColor}
          fillOpacity="0.15"
        />
        <path
          d="M13 10V16M10 12H16"
          stroke={markColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={cn(
          "font-serif font-medium tracking-[-0.02em]",
          s.text,
          textColor
        )}
      >
        Haven
      </span>
    </div>
  );
}
