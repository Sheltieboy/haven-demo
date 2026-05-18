import { cn } from "@/lib/utils";
import type { AlertSeverity } from "@/types";

interface StatusBadgeProps {
  severity: AlertSeverity | "neutral";
  label: string;
  className?: string;
  size?: "sm" | "md";
}

const SEVERITY_CLASSES: Record<string, string> = {
  urgent: "badge-urgent",
  warning: "badge-warning",
  ok: "badge-ok",
  info: "badge-info",
  neutral: "badge-neutral",
};

const SEVERITY_DOTS: Record<string, string> = {
  urgent: "bg-red-500",
  warning: "bg-amber-500",
  ok: "bg-emerald-500",
  info: "bg-blue-500",
  neutral: "bg-stone-400",
};

export function StatusBadge({ severity, label, className, size = "md" }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs",
        SEVERITY_CLASSES[severity],
        className
      )}
    >
      <span className={cn("inline-block rounded-full", size === "sm" ? "h-1.5 w-1.5" : "h-1.5 w-1.5", SEVERITY_DOTS[severity])} />
      {label}
    </span>
  );
}
