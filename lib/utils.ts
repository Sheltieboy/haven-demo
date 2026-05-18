import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency = "GBP",
  notation: "standard" | "compact" = "standard"
): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    notation,
    maximumFractionDigits: notation === "compact" ? 1 : 0,
  }).format(amount);
}

export function formatDate(
  dateString: string | undefined,
  options?: Intl.DateTimeFormatOptions
): string {
  if (!dateString) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  }).format(new Date(dateString));
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.round(diff / (1000 * 60 * 60 * 24));

  if (days < -1) return `${Math.abs(days)} days ago`;
  if (days === -1) return "Yesterday";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days < 7) return `In ${days} days`;
  if (days < 30) return `In ${Math.round(days / 7)} weeks`;
  if (days < 365) return `In ${Math.round(days / 30)} months`;
  return `In ${Math.round(days / 365)} years`;
}

export function getDaysUntil(dateString: string | undefined): number | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  const now = new Date();
  return Math.round((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getExpiryStatus(dateString: string | undefined): "urgent" | "warning" | "ok" | null {
  const days = getDaysUntil(dateString);
  if (days === null) return null;
  if (days < 30) return "urgent";
  if (days < 90) return "warning";
  return "ok";
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "…";
}

export function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const ROLE_LABELS: Record<string, string> = {
  principal: "Principal",
  family_member: "Family Member",
  pa: "Personal Assistant",
  estate_manager: "Estate Manager",
  staff: "Staff",
  advisor: "Advisor",
};

export const STAFF_ROLE_LABELS: Record<string, string> = {
  pa: "Personal Assistant",
  estate_manager: "Estate Manager",
  housekeeper: "Housekeeper",
  driver: "Driver",
  security: "Security",
  chef: "Private Chef",
  nanny: "Nanny",
  gardener: "Gardener",
  contractor: "Contractor",
  other: "Other",
};

export const PROPERTY_TYPE_LABELS: Record<string, string> = {
  residence: "Residence",
  villa: "Villa",
  chalet: "Chalet",
  apartment: "Apartment",
  estate: "Estate",
  other: "Property",
};

export const ASSET_CATEGORY_LABELS: Record<string, string> = {
  watch: "Watches",
  art: "Art",
  vehicle: "Vehicles",
  jewellery: "Jewellery",
  boat: "Boats & Marine",
  wine: "Wine & Spirits",
  property: "Property",
  other: "Other",
};

export const DOCUMENT_CATEGORY_LABELS: Record<string, string> = {
  passport: "Passports",
  legal: "Legal",
  insurance: "Insurance",
  medical: "Medical",
  tax: "Tax",
  membership: "Memberships",
  property: "Property",
  financial: "Financial",
  employment: "Employment",
  other: "Other",
};
