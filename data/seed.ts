import type {
  FamilyOffice,
  HavenUser,
  Property,
  PropertyTask,
  Document,
  StaffMember,
  Trip,
  Asset,
  VaultItem,
  Alert,
  ActivityItem,
} from "@/types";

export const FAMILY_OFFICE: FamilyOffice = {
  id: "fo_ashford_001",
  name: "The Ashford Family Office",
  slug: "ashford",
  plan: "white_glove",
  created_at: "2023-06-01T09:00:00Z",
};

export const CURRENT_USER: HavenUser = {
  id: "user_001",
  email: "edward.ashford@ashfordfamilyoffice.com",
  full_name: "Edward Ashford",
  role: "principal",
  family_office_id: FAMILY_OFFICE.id,
  created_at: "2023-06-01T09:00:00Z",
  last_seen_at: new Date().toISOString(),
};

// ─── Properties ───────────────────────────────────────────────────────────────

export const PROPERTIES: Property[] = [
  {
    id: "prop_001",
    family_office_id: FAMILY_OFFICE.id,
    name: "Mayfair Residence",
    type: "residence",
    country: "United Kingdom",
    city: "London",
    address: "47 Mount Street, Mayfair, London W1K",
    status: "active",
    bedrooms: 6,
    bathrooms: 5,
    area_sqm: 520,
    current_valuation: 14500000,
    insurance_expires: "2026-09-15",
    next_service_date: "2026-06-10",
    created_at: "2023-06-01T09:00:00Z",
  },
  {
    id: "prop_002",
    family_office_id: FAMILY_OFFICE.id,
    name: "Cyprus Villa",
    type: "villa",
    country: "Cyprus",
    city: "Limassol",
    address: "Agios Tychonas, Limassol District",
    status: "seasonal",
    bedrooms: 8,
    bathrooms: 7,
    area_sqm: 780,
    current_valuation: 4200000,
    insurance_expires: "2026-06-03",
    next_service_date: "2026-05-28",
    created_at: "2023-06-01T09:00:00Z",
  },
  {
    id: "prop_003",
    family_office_id: FAMILY_OFFICE.id,
    name: "Swiss Chalet",
    type: "chalet",
    country: "Switzerland",
    city: "Verbier",
    address: "Route de Medran, Verbier 1936",
    status: "maintenance",
    bedrooms: 5,
    bathrooms: 4,
    area_sqm: 380,
    current_valuation: 6800000,
    insurance_expires: "2027-01-20",
    next_service_date: "2026-05-15",
    created_at: "2023-06-01T09:00:00Z",
  },
  {
    id: "prop_004",
    family_office_id: FAMILY_OFFICE.id,
    name: "Dubai Apartment",
    type: "apartment",
    country: "United Arab Emirates",
    city: "Dubai",
    address: "Palm Jumeirah, Signature Villas, Dubai",
    status: "active",
    bedrooms: 4,
    bathrooms: 4,
    area_sqm: 310,
    current_valuation: 3100000,
    insurance_expires: "2026-11-30",
    next_service_date: "2026-07-01",
    created_at: "2023-06-01T09:00:00Z",
  },
];

export const PROPERTY_TASKS: PropertyTask[] = [
  { id: "pt_001", property_id: "prop_002", title: "Heating system annual service", description: "Book specialist from Limassol HVAC", priority: "high", status: "open", due_date: "2026-05-28", created_at: "2026-04-10T09:00:00Z" },
  { id: "pt_002", property_id: "prop_003", title: "Chalet heating service overdue", description: "Alpine maintenance team to inspect boiler and underfloor heating", priority: "urgent", status: "open", due_date: "2026-05-15", created_at: "2026-04-01T09:00:00Z" },
  { id: "pt_003", property_id: "prop_001", title: "Annual security system audit", description: "ADT Security annual contract review and system check", priority: "medium", status: "in_progress", due_date: "2026-06-01", created_at: "2026-04-20T09:00:00Z" },
  { id: "pt_004", property_id: "prop_004", title: "Air conditioning deep clean", description: "Pre-summer deep clean of all AC units", priority: "medium", status: "open", due_date: "2026-06-15", created_at: "2026-05-01T09:00:00Z" },
  { id: "pt_005", property_id: "prop_001", title: "Garden landscaping review", description: "Meet with Clifton Nurseries for seasonal planting plan", priority: "low", status: "open", due_date: "2026-06-20", created_at: "2026-05-05T09:00:00Z" },
];

// ─── Documents ────────────────────────────────────────────────────────────────

export const DOCUMENTS: Document[] = [
  { id: "doc_001", family_office_id: FAMILY_OFFICE.id, title: "Edward Ashford — Passport", category: "passport", owner_name: "Edward Ashford", expiry_date: "2029-03-12", issue_date: "2019-03-12", issuing_authority: "HMPO", reference_number: "PA1234567", is_verified: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2023-06-01T09:00:00Z" },
  { id: "doc_002", family_office_id: FAMILY_OFFICE.id, title: "Sophia Ashford — Passport", category: "passport", owner_name: "Sophia Ashford", expiry_date: "2026-07-22", issue_date: "2016-07-22", issuing_authority: "HMPO", reference_number: "PA7654321", is_verified: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2023-06-01T09:00:00Z" },
  { id: "doc_003", family_office_id: FAMILY_OFFICE.id, title: "James Ashford — Passport", category: "passport", owner_name: "James Ashford", expiry_date: "2028-11-05", issue_date: "2018-11-05", issuing_authority: "HMPO", reference_number: "PA9988776", is_verified: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2023-06-01T09:00:00Z" },
  { id: "doc_004", family_office_id: FAMILY_OFFICE.id, title: "Mayfair Residence — Buildings Insurance", category: "insurance", property_id: "prop_001", expiry_date: "2026-09-15", issuing_authority: "Lloyd's of London", reference_number: "POL-2024-MAY-001", is_verified: true, created_at: "2023-09-01T09:00:00Z", updated_at: "2024-09-01T09:00:00Z" },
  { id: "doc_005", family_office_id: FAMILY_OFFICE.id, title: "Cyprus Villa — Insurance Policy", category: "insurance", property_id: "prop_002", expiry_date: "2026-06-03", issuing_authority: "AXA Cyprus", reference_number: "AXA-CY-2024-7812", is_verified: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2024-06-01T09:00:00Z" },
  { id: "doc_006", family_office_id: FAMILY_OFFICE.id, title: "Ashford Family Trust — Deed", category: "legal", expiry_date: undefined, issuing_authority: "Withers LLP", reference_number: "WIT-2019-ASHFORD-003", is_verified: true, created_at: "2019-03-01T09:00:00Z", updated_at: "2019-03-01T09:00:00Z" },
  { id: "doc_007", family_office_id: FAMILY_OFFICE.id, title: "Wills — Edward & Catherine Ashford", category: "legal", expiry_date: undefined, issuing_authority: "Farrer & Co", reference_number: "FAR-WILL-2022-001", is_verified: true, created_at: "2022-01-15T09:00:00Z", updated_at: "2022-01-15T09:00:00Z" },
  { id: "doc_008", family_office_id: FAMILY_OFFICE.id, title: "UK Tax Return 2023/24", category: "tax", expiry_date: undefined, issuing_authority: "HMRC", reference_number: "UTR-3344556677", is_verified: true, created_at: "2024-01-31T09:00:00Z", updated_at: "2024-01-31T09:00:00Z" },
  { id: "doc_009", family_office_id: FAMILY_OFFICE.id, title: "Annabel's Membership Card", category: "membership", owner_name: "Edward Ashford", expiry_date: "2026-12-31", is_verified: true, created_at: "2024-01-01T09:00:00Z", updated_at: "2024-01-01T09:00:00Z" },
  { id: "doc_010", family_office_id: FAMILY_OFFICE.id, title: "Edward Ashford — Medical Summary", category: "medical", owner_name: "Edward Ashford", expiry_date: undefined, issuing_authority: "Dr. James Harrington, Lister Hospital", is_verified: true, created_at: "2024-03-10T09:00:00Z", updated_at: "2024-03-10T09:00:00Z" },
];

// ─── Staff ────────────────────────────────────────────────────────────────────

export const STAFF_MEMBERS: StaffMember[] = [
  { id: "staff_001", family_office_id: FAMILY_OFFICE.id, full_name: "Margaret Chen", role: "pa", email: "m.chen@ashfordfamilyoffice.com", phone: "+44 7700 900001", assigned_properties: ["prop_001"], access_level: "full", start_date: "2019-03-01", status: "active", created_at: "2019-03-01T09:00:00Z" },
  { id: "staff_002", family_office_id: FAMILY_OFFICE.id, full_name: "Robert Finch", role: "estate_manager", email: "r.finch@ashfordfamilyoffice.com", phone: "+44 7700 900002", assigned_properties: ["prop_001", "prop_002", "prop_003", "prop_004"], access_level: "full", start_date: "2020-06-01", status: "active", created_at: "2020-06-01T09:00:00Z" },
  { id: "staff_003", family_office_id: FAMILY_OFFICE.id, full_name: "Antoine Dubois", role: "driver", email: "a.dubois@ashfordfamilyoffice.com", phone: "+44 7700 900003", assigned_properties: ["prop_001"], access_level: "limited", start_date: "2021-01-10", status: "active", created_at: "2021-01-10T09:00:00Z" },
  { id: "staff_004", family_office_id: FAMILY_OFFICE.id, full_name: "Anya Petrovic", role: "housekeeper", email: undefined, phone: "+44 7700 900004", assigned_properties: ["prop_001"], access_level: "limited", start_date: "2022-04-01", status: "active", created_at: "2022-04-01T09:00:00Z" },
  { id: "staff_005", family_office_id: FAMILY_OFFICE.id, full_name: "Marcus Williams", role: "security", email: "m.williams@ashfordfamilyoffice.com", phone: "+44 7700 900005", assigned_properties: ["prop_001", "prop_002"], access_level: "limited", start_date: "2020-09-15", status: "active", created_at: "2020-09-15T09:00:00Z" },
  { id: "staff_006", family_office_id: FAMILY_OFFICE.id, full_name: "Sofia Constantinou", role: "housekeeper", phone: "+357 9700 0001", assigned_properties: ["prop_002"], access_level: "limited", start_date: "2021-05-01", status: "active", created_at: "2021-05-01T09:00:00Z" },
];

// ─── Travel ───────────────────────────────────────────────────────────────────

export const TRIPS: Trip[] = [
  {
    id: "trip_001",
    family_office_id: FAMILY_OFFICE.id,
    title: "Dubai — Summer 2026",
    destination_country: "United Arab Emirates",
    destination_city: "Dubai",
    departure_date: "2026-08-02",
    return_date: "2026-08-16",
    status: "confirmed",
    travellers: ["Edward Ashford", "Catherine Ashford", "Sophia Ashford", "James Ashford"],
    hotel_name: "One&Only The Palm",
    hotel_confirmation: "OO-2026-44821",
    flight_outbound: "BA107 — LHR to DXB — 02 Aug 08:15",
    flight_return: "BA108 — DXB to LHR — 16 Aug 23:55",
    driver_arranged: true,
    visa_required: false,
    notes: "Sophia passport review required — expires 22 July. Arrange renewal urgently.",
    created_at: "2026-02-15T09:00:00Z",
  },
  {
    id: "trip_002",
    family_office_id: FAMILY_OFFICE.id,
    title: "Cyprus — July 2026",
    destination_country: "Cyprus",
    destination_city: "Limassol",
    departure_date: "2026-07-04",
    return_date: "2026-07-18",
    status: "confirmed",
    travellers: ["Edward Ashford", "Catherine Ashford"],
    flight_outbound: "TK1976 — LHR to LCA — 04 Jul 07:30",
    flight_return: "TK1977 — LCA to LHR — 18 Jul 20:15",
    driver_arranged: true,
    visa_required: false,
    created_at: "2026-03-10T09:00:00Z",
  },
  {
    id: "trip_003",
    family_office_id: FAMILY_OFFICE.id,
    title: "New York — September 2026",
    destination_country: "United States",
    destination_city: "New York",
    departure_date: "2026-09-08",
    return_date: "2026-09-14",
    status: "planning",
    travellers: ["Edward Ashford"],
    hotel_name: "The Mark Hotel",
    visa_required: false,
    created_at: "2026-04-01T09:00:00Z",
  },
];

// ─── Assets ───────────────────────────────────────────────────────────────────

export const ASSETS: Asset[] = [
  { id: "asset_001", family_office_id: FAMILY_OFFICE.id, name: "Patek Philippe Nautilus 5711", category: "watch", make_model: "Patek Philippe Nautilus 5711/1A", year: 2019, purchase_price: 38000, current_valuation: 120000, last_valued_date: "2025-11-01", insured: true, insurer: "Hiscox", insurance_expires: "2026-11-01", storage_location: "Mayfair Residence — Safe", created_at: "2019-09-01T09:00:00Z" },
  { id: "asset_002", family_office_id: FAMILY_OFFICE.id, name: "Rolex Daytona (Platinum)", category: "watch", make_model: "Rolex Cosmograph Daytona 116506", year: 2021, purchase_price: 72000, current_valuation: 89000, last_valued_date: "2025-11-01", insured: true, insurer: "Hiscox", insurance_expires: "2026-11-01", storage_location: "Mayfair Residence — Safe", created_at: "2021-03-01T09:00:00Z" },
  { id: "asset_003", family_office_id: FAMILY_OFFICE.id, name: "Lucian Freud — Portrait (1996)", category: "art", year: 1996, purchase_price: 1200000, current_valuation: 2400000, last_valued_date: "2025-06-01", insured: true, insurer: "AXA Art", insurance_expires: "2026-06-01", storage_location: "Mayfair Residence — Drawing Room", created_at: "2015-05-01T09:00:00Z" },
  { id: "asset_004", family_office_id: FAMILY_OFFICE.id, name: "Rolls-Royce Ghost (2023)", category: "vehicle", make_model: "Rolls-Royce Ghost Extended", year: 2023, purchase_price: 380000, current_valuation: 340000, last_valued_date: "2025-09-01", insured: true, insurer: "Adrian Flux", insurance_expires: "2027-03-01", storage_location: "Mayfair Residence — Garage", created_at: "2023-03-01T09:00:00Z" },
  { id: "asset_005", family_office_id: FAMILY_OFFICE.id, name: "Bentley Bentayga EWB", category: "vehicle", make_model: "Bentley Bentayga Extended Wheelbase", year: 2022, purchase_price: 195000, current_valuation: 155000, last_valued_date: "2025-09-01", insured: true, insurer: "Adrian Flux", insurance_expires: "2027-02-01", storage_location: "Mayfair Residence — Garage", created_at: "2022-06-01T09:00:00Z" },
  { id: "asset_006", family_office_id: FAMILY_OFFICE.id, name: "Burgundy Collection (240 bottles)", category: "wine", purchase_price: 85000, current_valuation: 140000, last_valued_date: "2025-07-01", insured: false, storage_location: "Octavian Vaults, Corsham", created_at: "2020-01-01T09:00:00Z" },
  { id: "asset_007", family_office_id: FAMILY_OFFICE.id, name: "Sunseeker Predator 65 EVO", category: "boat", make_model: "Sunseeker Predator 65 EVO", year: 2022, purchase_price: 1800000, current_valuation: 1600000, last_valued_date: "2025-10-01", insured: true, insurer: "Pantaenius", insurance_expires: "2026-10-01", storage_location: "Limassol Marina, Cyprus", created_at: "2022-07-01T09:00:00Z" },
];

// ─── Vault ────────────────────────────────────────────────────────────────────

export const VAULT_ITEMS: VaultItem[] = [
  { id: "vault_001", family_office_id: FAMILY_OFFICE.id, type: "emergency_contact", title: "Primary Emergency Contacts", content: "Dr. James Harrington (GP): +44 20 7730 0000\nWithers LLP (Legal): +44 20 7597 6000\nFarrer & Co (Wills): +44 20 3375 7000\nHiscox Emergency Claims: +44 800 116 4000", access_roles: ["principal", "pa", "estate_manager"], is_encrypted: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2024-01-10T09:00:00Z" },
  { id: "vault_002", family_office_id: FAMILY_OFFICE.id, type: "legal_instruction", title: "Executor Instructions", content: "Primary Executor: Sir David Pemberton\nSecondary Executor: Margaret Chen (PA)\nSolicitors: Farrer & Co, 66 Lincoln's Inn Fields", access_roles: ["principal"], is_encrypted: true, created_at: "2022-01-15T09:00:00Z", updated_at: "2022-01-15T09:00:00Z" },
  { id: "vault_003", family_office_id: FAMILY_OFFICE.id, type: "digital_access", title: "Digital Asset Access Summary", content: "Instructions for accessing digital accounts held in encrypted note in LastPass vault. Master password held with Farrer & Co.", access_roles: ["principal", "pa"], is_encrypted: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2024-06-01T09:00:00Z" },
  { id: "vault_004", family_office_id: FAMILY_OFFICE.id, type: "protocol", title: "Security Incident Protocol", content: "In the event of a security incident at any property:\n1. Call Marcus Williams (Head of Security): +44 7700 900005\n2. Contact police: 999 (UK) / 112 (EU)\n3. Notify Robert Finch (Estate Manager)\n4. Do not engage publicly or with media", access_roles: ["principal", "pa", "estate_manager", "staff"], is_encrypted: false, created_at: "2023-06-01T09:00:00Z", updated_at: "2023-06-01T09:00:00Z" },
  { id: "vault_005", family_office_id: FAMILY_OFFICE.id, type: "medical", title: "Family Medical Summary", content: "Edward Ashford: No known allergies. Blood type O+. GP: Dr. Harrington.\nCatherine Ashford: Penicillin allergy (severe). Blood type A+.\nSophia Ashford: Nut allergy (Epipen carried at all times). Blood type A-.\nJames Ashford: No known allergies. Blood type O+.", access_roles: ["principal", "pa"], is_encrypted: true, created_at: "2023-06-01T09:00:00Z", updated_at: "2024-03-10T09:00:00Z" },
];

// ─── Alerts ───────────────────────────────────────────────────────────────────

export const ALERTS: Alert[] = [
  { id: "alert_001", type: "document_expiry", severity: "urgent", title: "Sophia's passport expires before August travel", description: "Sophia Ashford's passport expires 22 July 2026 — before the Dubai trip departing 2 August. Renewal must be initiated immediately.", action_label: "View Document", action_href: "/documents", entity_id: "doc_002", entity_type: "document", is_dismissed: false, due_date: "2026-06-01", created_at: "2026-05-18T07:00:00Z" },
  { id: "alert_002", type: "insurance_expiry", severity: "urgent", title: "Cyprus Villa insurance expires in 16 days", description: "AXA policy for Cyprus Villa (POL CY-2024-7812) expires 3 June 2026. Contact Robert Finch to arrange renewal.", action_label: "Review Insurance", action_href: "/documents", entity_id: "doc_005", entity_type: "document", is_dismissed: false, due_date: "2026-06-03", created_at: "2026-05-17T07:00:00Z" },
  { id: "alert_003", type: "maintenance", severity: "warning", title: "Chalet heating service overdue", description: "Swiss Chalet heating system service was due 15 May. Alpine maintenance team not yet confirmed.", action_label: "View Property", action_href: "/properties/prop_003", entity_id: "prop_003", entity_type: "property", is_dismissed: false, due_date: "2026-05-15", created_at: "2026-05-16T07:00:00Z" },
  { id: "alert_004", type: "travel", severity: "info", title: "Driver confirmed for Heathrow pickup", description: "Antoine Dubois confirmed for Heathrow Terminal 5 pickup on 18 June. Emirates flight EK003.", action_label: "View Trip", action_href: "/travel", entity_id: "trip_002", entity_type: "trip", is_dismissed: false, created_at: "2026-05-18T08:00:00Z" },
  { id: "alert_005", type: "asset_valuation", severity: "info", title: "Annual asset valuation due", description: "Scheduled valuation review for art collection and watches. Last valued November 2025.", action_label: "View Assets", action_href: "/assets", is_dismissed: false, due_date: "2026-11-01", created_at: "2026-05-18T07:00:00Z" },
  { id: "alert_006", type: "document_expiry", severity: "warning", title: "Wine collection uninsured", description: "Burgundy collection (240 bottles, est. £140k) held at Octavian Vaults has no active insurance policy on record.", action_label: "View Asset", action_href: "/assets", entity_id: "asset_006", entity_type: "asset", is_dismissed: false, created_at: "2026-05-17T07:00:00Z" },
];

// ─── Activity Feed ─────────────────────────────────────────────────────────────

export const ACTIVITY: ActivityItem[] = [
  { id: "act_001", type: "document_upload", actor: "Margaret Chen", actor_role: "PA", description: "Uploaded UK Tax Return 2023/24 to Documents", created_at: "2026-05-17T16:22:00Z" },
  { id: "act_002", type: "staff_action", actor: "Robert Finch", actor_role: "Estate Manager", description: "Updated Swiss Chalet maintenance task — contacted Alpine Service Group", created_at: "2026-05-17T14:10:00Z" },
  { id: "act_003", type: "travel", actor: "Margaret Chen", actor_role: "PA", description: "Confirmed hotel booking — One&Only The Palm for August Dubai trip", created_at: "2026-05-16T11:35:00Z" },
  { id: "act_004", type: "document_upload", actor: "Robert Finch", actor_role: "Estate Manager", description: "Uploaded Cyprus Villa service records for 2026", created_at: "2026-05-15T09:45:00Z" },
  { id: "act_005", type: "access", actor: "Marcus Williams", actor_role: "Security", description: "Accessed Mayfair Residence security protocols", created_at: "2026-05-14T08:20:00Z" },
  { id: "act_006", type: "travel", actor: "Margaret Chen", actor_role: "PA", description: "Created draft travel brief for Dubai August trip", created_at: "2026-05-13T15:00:00Z" },
  { id: "act_007", type: "maintenance", actor: "Robert Finch", actor_role: "Estate Manager", description: "Scheduled ADT security audit at Mayfair Residence — 1 June", created_at: "2026-05-12T10:30:00Z" },
];

// ─── AI Concierge Suggestions ─────────────────────────────────────────────────

export const CONCIERGE_NOTICES = [
  { id: "cn_001", category: "attention", title: "Sophia's passport must be renewed before 22 July", detail: "Dubai trip departs 2 August. Without renewal, Sophia cannot travel. Allow 6 weeks for standard processing, or 1 week for premium fast-track." },
  { id: "cn_002", category: "attention", title: "Cyprus insurance expires in 16 days", detail: "Cyprus Villa (£4.2m valuation) will be uninsured from 3 June if not renewed. Robert Finch should contact AXA Cyprus immediately." },
  { id: "cn_003", category: "upcoming_risk", title: "Swiss Chalet heating unserviced since October", detail: "The chalet is currently in off-season. Heating service should be completed before next winter season begins in November." },
  { id: "cn_004", category: "noticed", title: "Wine collection (est. £140k) has no insurance policy on record", detail: "240 bottles held at Octavian Vaults, Corsham. Worth adding to a specialist fine wine policy — Hiscox or Chubb offer appropriate cover." },
  { id: "cn_005", category: "recommendation", title: "Generate Dubai travel brief for review", detail: "August Dubai trip is confirmed. Haven can prepare a full travel brief including passport status, flight details, hotel, transport, contacts, and local briefing." },
];
