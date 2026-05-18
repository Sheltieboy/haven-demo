// ─── Auth & Users ─────────────────────────────────────────────────────────────

export type UserRole =
  | "principal"
  | "family_member"
  | "pa"
  | "estate_manager"
  | "staff"
  | "advisor";

export interface HavenUser {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  family_office_id: string;
  created_at: string;
  last_seen_at?: string;
}

export interface FamilyOffice {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  plan: "individual" | "family_office" | "white_glove";
  created_at: string;
}

// ─── Properties ───────────────────────────────────────────────────────────────

export type PropertyStatus = "active" | "seasonal" | "maintenance" | "vacant";

export interface Property {
  id: string;
  family_office_id: string;
  name: string;
  type: "residence" | "villa" | "chalet" | "apartment" | "estate" | "other";
  country: string;
  city: string;
  address?: string;
  status: PropertyStatus;
  cover_image?: string;
  bedrooms?: number;
  bathrooms?: number;
  area_sqm?: number;
  purchase_price?: number;
  current_valuation?: number;
  insurance_expires?: string;
  next_service_date?: string;
  notes?: string;
  created_at: string;
}

export interface PropertyTask {
  id: string;
  property_id: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_progress" | "completed";
  assigned_to?: string;
  due_date?: string;
  created_at: string;
}

// ─── Documents ────────────────────────────────────────────────────────────────

export type DocumentCategory =
  | "passport"
  | "legal"
  | "insurance"
  | "medical"
  | "tax"
  | "membership"
  | "property"
  | "financial"
  | "employment"
  | "other";

export interface Document {
  id: string;
  family_office_id: string;
  title: string;
  category: DocumentCategory;
  file_url?: string;
  file_name?: string;
  file_size?: number;
  file_type?: string;
  owner_name?: string;
  owner_id?: string;
  property_id?: string;
  expiry_date?: string;
  issue_date?: string;
  issuing_authority?: string;
  reference_number?: string;
  tags?: string[];
  ai_summary?: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

// ─── Staff ────────────────────────────────────────────────────────────────────

export type StaffRole =
  | "pa"
  | "estate_manager"
  | "housekeeper"
  | "driver"
  | "security"
  | "chef"
  | "nanny"
  | "gardener"
  | "contractor"
  | "other";

export interface StaffMember {
  id: string;
  family_office_id: string;
  full_name: string;
  role: StaffRole;
  email?: string;
  phone?: string;
  avatar_url?: string;
  assigned_properties: string[];
  access_level: "full" | "limited" | "view_only";
  start_date?: string;
  status: "active" | "on_leave" | "former";
  notes?: string;
  created_at: string;
}

// ─── Travel ───────────────────────────────────────────────────────────────────

export type TripStatus = "planning" | "confirmed" | "active" | "completed" | "cancelled";

export interface Trip {
  id: string;
  family_office_id: string;
  title: string;
  destination_country: string;
  destination_city: string;
  departure_date: string;
  return_date: string;
  status: TripStatus;
  travellers: string[];
  hotel_name?: string;
  hotel_confirmation?: string;
  flight_outbound?: string;
  flight_return?: string;
  driver_arranged?: boolean;
  visa_required?: boolean;
  visa_status?: "not_required" | "pending" | "approved";
  notes?: string;
  created_at: string;
}

// ─── Assets ───────────────────────────────────────────────────────────────────

export type AssetCategory =
  | "watch"
  | "art"
  | "vehicle"
  | "jewellery"
  | "boat"
  | "wine"
  | "property"
  | "other";

export interface Asset {
  id: string;
  family_office_id: string;
  name: string;
  category: AssetCategory;
  description?: string;
  make_model?: string;
  year?: number;
  serial_number?: string;
  purchase_price?: number;
  purchase_date?: string;
  current_valuation?: number;
  last_valued_date?: string;
  insured: boolean;
  insurer?: string;
  insurance_policy?: string;
  insurance_expires?: string;
  storage_location?: string;
  images?: string[];
  notes?: string;
  created_at: string;
}

// ─── Vault ────────────────────────────────────────────────────────────────────

export type VaultItemType =
  | "emergency_contact"
  | "legal_instruction"
  | "inheritance"
  | "digital_access"
  | "protocol"
  | "medical"
  | "financial_summary";

export interface VaultItem {
  id: string;
  family_office_id: string;
  type: VaultItemType;
  title: string;
  content?: string;
  file_url?: string;
  access_roles: UserRole[];
  is_encrypted: boolean;
  created_at: string;
  updated_at: string;
}

// ─── Notifications & Activity ─────────────────────────────────────────────────

export type AlertSeverity = "info" | "warning" | "urgent" | "ok";

export interface Alert {
  id: string;
  type: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  action_label?: string;
  action_href?: string;
  entity_id?: string;
  entity_type?: string;
  is_dismissed: boolean;
  due_date?: string;
  created_at: string;
}

export interface ActivityItem {
  id: string;
  type: string;
  actor: string;
  actor_role?: string;
  description: string;
  entity_id?: string;
  entity_type?: string;
  created_at: string;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number | string;
  roles?: UserRole[];
}
