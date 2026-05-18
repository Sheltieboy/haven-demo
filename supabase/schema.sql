-- ============================================================
-- Haven — Supabase PostgreSQL Schema
-- ============================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ─── Family Offices ───────────────────────────────────────────────────────────

create table public.family_offices (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  slug        text unique not null,
  logo_url    text,
  plan        text not null check (plan in ('individual', 'family_office', 'white_glove')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ─── Users ────────────────────────────────────────────────────────────────────

create table public.haven_users (
  id                  uuid primary key references auth.users(id) on delete cascade,
  family_office_id    uuid not null references public.family_offices(id) on delete cascade,
  full_name           text not null,
  avatar_url          text,
  role                text not null check (role in ('principal', 'family_member', 'pa', 'estate_manager', 'staff', 'advisor')),
  is_active           boolean not null default true,
  last_seen_at        timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Properties ───────────────────────────────────────────────────────────────

create table public.properties (
  id                   uuid primary key default uuid_generate_v4(),
  family_office_id     uuid not null references public.family_offices(id) on delete cascade,
  name                 text not null,
  type                 text not null check (type in ('residence', 'villa', 'chalet', 'apartment', 'estate', 'other')),
  country              text not null,
  city                 text not null,
  address              text,
  status               text not null default 'active' check (status in ('active', 'seasonal', 'maintenance', 'vacant')),
  cover_image_url      text,
  bedrooms             integer,
  bathrooms            integer,
  area_sqm             numeric,
  purchase_price       numeric,
  current_valuation    numeric,
  insurance_expires    date,
  next_service_date    date,
  notes                text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- ─── Property Staff Junction ──────────────────────────────────────────────────

create table public.property_staff (
  property_id  uuid not null references public.properties(id) on delete cascade,
  staff_id     uuid not null references public.haven_users(id) on delete cascade,
  primary key (property_id, staff_id)
);

-- ─── Property Tasks ───────────────────────────────────────────────────────────

create table public.property_tasks (
  id            uuid primary key default uuid_generate_v4(),
  property_id   uuid not null references public.properties(id) on delete cascade,
  title         text not null,
  description   text,
  priority      text not null default 'medium' check (priority in ('low', 'medium', 'high', 'urgent')),
  status        text not null default 'open' check (status in ('open', 'in_progress', 'completed')),
  assigned_to   uuid references public.haven_users(id),
  due_date      date,
  completed_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ─── Documents ────────────────────────────────────────────────────────────────

create table public.documents (
  id                  uuid primary key default uuid_generate_v4(),
  family_office_id    uuid not null references public.family_offices(id) on delete cascade,
  title               text not null,
  category            text not null check (category in ('passport', 'legal', 'insurance', 'medical', 'tax', 'membership', 'property', 'financial', 'employment', 'other')),
  file_url            text,
  file_name           text,
  file_size           bigint,
  file_type           text,
  storage_path        text,
  owner_user_id       uuid references public.haven_users(id),
  owner_name          text,
  property_id         uuid references public.properties(id),
  expiry_date         date,
  issue_date          date,
  issuing_authority   text,
  reference_number    text,
  tags                text[],
  ai_summary          text,
  is_verified         boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- Document metadata extracted by AI
create table public.document_metadata (
  id           uuid primary key default uuid_generate_v4(),
  document_id  uuid not null references public.documents(id) on delete cascade,
  key          text not null,
  value        text,
  confidence   numeric,
  extracted_at timestamptz not null default now()
);

-- ─── Staff Members ────────────────────────────────────────────────────────────

create table public.staff_members (
  id                  uuid primary key default uuid_generate_v4(),
  family_office_id    uuid not null references public.family_offices(id) on delete cascade,
  user_id             uuid references public.haven_users(id),
  full_name           text not null,
  role                text not null check (role in ('pa', 'estate_manager', 'housekeeper', 'driver', 'security', 'chef', 'nanny', 'gardener', 'contractor', 'other')),
  email               text,
  phone               text,
  avatar_url          text,
  access_level        text not null default 'limited' check (access_level in ('full', 'limited', 'view_only')),
  start_date          date,
  status              text not null default 'active' check (status in ('active', 'on_leave', 'former')),
  notes               text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create table public.staff_property_assignments (
  staff_id     uuid not null references public.staff_members(id) on delete cascade,
  property_id  uuid not null references public.properties(id) on delete cascade,
  primary key (staff_id, property_id)
);

-- ─── Trips ────────────────────────────────────────────────────────────────────

create table public.trips (
  id                    uuid primary key default uuid_generate_v4(),
  family_office_id      uuid not null references public.family_offices(id) on delete cascade,
  title                 text not null,
  destination_country   text not null,
  destination_city      text not null,
  departure_date        date not null,
  return_date           date not null,
  status                text not null default 'planning' check (status in ('planning', 'confirmed', 'active', 'completed', 'cancelled')),
  hotel_name            text,
  hotel_confirmation    text,
  flight_outbound       text,
  flight_return         text,
  driver_arranged       boolean default false,
  visa_required         boolean default false,
  visa_status           text check (visa_status in ('not_required', 'pending', 'approved')),
  notes                 text,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

create table public.trip_travellers (
  trip_id     uuid not null references public.trips(id) on delete cascade,
  user_id     uuid references public.haven_users(id),
  name        text not null,
  primary key (trip_id, name)
);

-- ─── Assets ───────────────────────────────────────────────────────────────────

create table public.asset_categories (
  id    text primary key,
  label text not null
);

insert into public.asset_categories values
  ('watch', 'Watches'),
  ('art', 'Art'),
  ('vehicle', 'Vehicles'),
  ('jewellery', 'Jewellery'),
  ('boat', 'Boats & Marine'),
  ('wine', 'Wine & Spirits'),
  ('property', 'Property'),
  ('other', 'Other');

create table public.assets (
  id                  uuid primary key default uuid_generate_v4(),
  family_office_id    uuid not null references public.family_offices(id) on delete cascade,
  name                text not null,
  category            text not null references public.asset_categories(id),
  description         text,
  make_model          text,
  year                integer,
  serial_number       text,
  purchase_price      numeric,
  purchase_date       date,
  current_valuation   numeric,
  last_valued_date    date,
  insured             boolean not null default false,
  insurer             text,
  insurance_policy    text,
  insurance_expires   date,
  storage_location    text,
  notes               text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create table public.asset_images (
  id         uuid primary key default uuid_generate_v4(),
  asset_id   uuid not null references public.assets(id) on delete cascade,
  url        text not null,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

-- ─── Vault ────────────────────────────────────────────────────────────────────

create table public.vault_items (
  id                  uuid primary key default uuid_generate_v4(),
  family_office_id    uuid not null references public.family_offices(id) on delete cascade,
  type                text not null check (type in ('emergency_contact', 'legal_instruction', 'inheritance', 'digital_access', 'protocol', 'medical', 'financial_summary')),
  title               text not null,
  content             text,
  file_url            text,
  access_roles        text[] not null default '{"principal"}',
  is_encrypted        boolean not null default true,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Audit Log ────────────────────────────────────────────────────────────────

create table public.audit_logs (
  id               uuid primary key default uuid_generate_v4(),
  family_office_id uuid not null references public.family_offices(id) on delete cascade,
  user_id          uuid references public.haven_users(id),
  action           text not null,
  entity_type      text,
  entity_id        uuid,
  metadata         jsonb,
  ip_address       inet,
  user_agent       text,
  created_at       timestamptz not null default now()
);

-- ─── Notifications ────────────────────────────────────────────────────────────

create table public.notifications (
  id               uuid primary key default uuid_generate_v4(),
  family_office_id uuid not null references public.family_offices(id) on delete cascade,
  user_id          uuid references public.haven_users(id),
  type             text not null,
  severity         text not null check (severity in ('info', 'warning', 'urgent', 'ok')),
  title            text not null,
  description      text,
  entity_type      text,
  entity_id        uuid,
  action_label     text,
  action_href      text,
  is_dismissed     boolean not null default false,
  dismissed_at     timestamptz,
  due_date         date,
  created_at       timestamptz not null default now()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────

create index idx_haven_users_family_office on public.haven_users(family_office_id);
create index idx_properties_family_office on public.properties(family_office_id);
create index idx_documents_family_office on public.documents(family_office_id);
create index idx_documents_category on public.documents(category);
create index idx_documents_expiry on public.documents(expiry_date) where expiry_date is not null;
create index idx_staff_members_family_office on public.staff_members(family_office_id);
create index idx_trips_family_office on public.trips(family_office_id);
create index idx_assets_family_office on public.assets(family_office_id);
create index idx_vault_items_family_office on public.vault_items(family_office_id);
create index idx_audit_logs_family_office on public.audit_logs(family_office_id);
create index idx_audit_logs_created_at on public.audit_logs(created_at desc);
create index idx_notifications_user on public.notifications(user_id, is_dismissed);

-- ─── Row Level Security ───────────────────────────────────────────────────────

alter table public.family_offices enable row level security;
alter table public.haven_users enable row level security;
alter table public.properties enable row level security;
alter table public.property_tasks enable row level security;
alter table public.documents enable row level security;
alter table public.staff_members enable row level security;
alter table public.trips enable row level security;
alter table public.assets enable row level security;
alter table public.vault_items enable row level security;
alter table public.audit_logs enable row level security;
alter table public.notifications enable row level security;

-- RLS helper function
create or replace function public.get_user_family_office_id()
returns uuid language sql stable security definer
as $$
  select family_office_id from public.haven_users where id = auth.uid()
$$;

create or replace function public.get_user_role()
returns text language sql stable security definer
as $$
  select role from public.haven_users where id = auth.uid()
$$;

-- Family offices: users can only see their own
create policy "Users see own family office"
  on public.family_offices for select
  using (id = public.get_user_family_office_id());

-- Haven users: see members of own family office
create policy "Users see own family office members"
  on public.haven_users for select
  using (family_office_id = public.get_user_family_office_id());

-- Properties: all members of family office can read
create policy "Family office members read properties"
  on public.properties for select
  using (family_office_id = public.get_user_family_office_id());

-- Properties: only principal, pa, estate_manager can write
create policy "Authorised roles write properties"
  on public.properties for all
  using (
    family_office_id = public.get_user_family_office_id()
    and public.get_user_role() in ('principal', 'pa', 'estate_manager')
  );

-- Documents: family office members read
create policy "Family office members read documents"
  on public.documents for select
  using (family_office_id = public.get_user_family_office_id());

-- Documents: principal/pa write
create policy "Authorised roles write documents"
  on public.documents for all
  using (
    family_office_id = public.get_user_family_office_id()
    and public.get_user_role() in ('principal', 'pa')
  );

-- Vault: only principal can read all, others limited by access_roles
create policy "Vault access by role"
  on public.vault_items for select
  using (
    family_office_id = public.get_user_family_office_id()
    and (
      public.get_user_role() = 'principal'
      or public.get_user_role() = any(access_roles)
    )
  );

-- Assets, trips, staff: family office read
create policy "Family office members read assets"
  on public.assets for select
  using (family_office_id = public.get_user_family_office_id());

create policy "Family office members read trips"
  on public.trips for select
  using (family_office_id = public.get_user_family_office_id());

create policy "Family office members read staff"
  on public.staff_members for select
  using (family_office_id = public.get_user_family_office_id());

-- Audit logs: principal sees all, others see own
create policy "Principal sees all audit logs"
  on public.audit_logs for select
  using (
    family_office_id = public.get_user_family_office_id()
    and (public.get_user_role() = 'principal' or user_id = auth.uid())
  );

-- Notifications: users see own
create policy "Users see own notifications"
  on public.notifications for select
  using (
    family_office_id = public.get_user_family_office_id()
    and (user_id = auth.uid() or user_id is null)
  );

-- ─── Updated_at triggers ──────────────────────────────────────────────────────

create or replace function public.update_updated_at()
returns trigger language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger update_family_offices_updated_at
  before update on public.family_offices
  for each row execute function public.update_updated_at();

create trigger update_haven_users_updated_at
  before update on public.haven_users
  for each row execute function public.update_updated_at();

create trigger update_properties_updated_at
  before update on public.properties
  for each row execute function public.update_updated_at();

create trigger update_documents_updated_at
  before update on public.documents
  for each row execute function public.update_updated_at();

create trigger update_staff_members_updated_at
  before update on public.staff_members
  for each row execute function public.update_updated_at();

create trigger update_trips_updated_at
  before update on public.trips
  for each row execute function public.update_updated_at();

create trigger update_assets_updated_at
  before update on public.assets
  for each row execute function public.update_updated_at();

create trigger update_vault_items_updated_at
  before update on public.vault_items
  for each row execute function public.update_updated_at();
