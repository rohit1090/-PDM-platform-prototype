-- Police Detail Management Platform schema
-- Role-driven accountability, location assignment, work-hour tracking,
-- vendor reconciliation, payment-only NG Detail Admin controls, and auditability.

create table roles (
  id bigserial primary key,
  code text not null unique check (code in ('general_foreman', 'arborist', 'vendor_biller', 'ng_detail_admin')),
  name text not null,
  hierarchy_level int not null unique,
  created_at timestamptz not null default now()
);

create table users (
  id bigserial primary key,
  role_id bigint not null references roles(id),
  full_name text not null,
  employee_id text not null unique,
  username text not null unique,
  password_hash text not null,
  phone_number text not null unique,
  email text not null unique,
  location_label text,
  zone_label text,
  address text,
  status text not null default 'active' check (status in ('active', 'inactive', 'locked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table password_reset_otps (
  id bigserial primary key,
  user_id bigint not null references users(id),
  phone_number text not null,
  otp_hash text not null,
  status text not null default 'sent' check (status in ('sent', 'verified', 'expired', 'used')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table states (
  id bigserial primary key,
  name text not null unique
);

create table regions (
  id bigserial primary key,
  state_id bigint not null references states(id),
  name text not null,
  unique (state_id, name)
);

create table zones (
  id bigserial primary key,
  region_id bigint not null references regions(id),
  name text not null,
  unique (region_id, name)
);

create table locations (
  id bigserial primary key,
  zone_id bigint not null references zones(id),
  location_name text not null,
  address text not null,
  latitude numeric(10,7) not null,
  longitude numeric(10,7) not null,
  assigned_arborist_user_id bigint not null references users(id),
  assigned_general_foreman_user_id bigint not null references users(id),
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table work_entries (
  id bigserial primary key,
  work_entry_number text not null unique,
  created_by_user_id bigint not null references users(id),
  location_id bigint not null references locations(id),
  assigned_arborist_user_id bigint not null references users(id),
  start_date date not null,
  end_date date not null,
  start_time time,
  end_time time,
  lump_sum_hours numeric(8,2),
  total_hours numeric(8,2) not null check (total_hours >= 0),
  work_description text not null,
  personnel text,
  rate numeric(10,2) not null default 0,
  status text not null check (status in ('draft', 'submitted', 'verified', 'rejected', 'invoice_created', 'reconciled', 'payment_pending', 'paid')),
  reviewer_user_id bigint references users(id),
  reviewer_comments text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table invoices (
  id bigserial primary key,
  invoice_number text not null unique,
  vendor_biller_user_id bigint not null references users(id),
  invoice_date date not null,
  status text not null check (status in ('invoice_created', 'reconciliation_pending', 'reconciled', 'sent_for_payment', 'payment_approved', 'payment_released', 'paid')),
  subtotal_amount numeric(12,2) not null default 0,
  tax_amount numeric(12,2) not null default 0,
  grand_total_amount numeric(12,2) not null default 0,
  reconciliation_comments text,
  payment_comments text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table invoice_line_items (
  id bigserial primary key,
  invoice_id bigint not null references invoices(id),
  work_entry_id bigint not null references work_entries(id),
  hours numeric(8,2) not null,
  rate numeric(10,2) not null,
  amount numeric(12,2) not null,
  unique (invoice_id, work_entry_id)
);

create table reconciliation_checks (
  id bigserial primary key,
  invoice_id bigint not null references invoices(id),
  checked_by_user_id bigint not null references users(id),
  hours_match boolean not null default false,
  location_match boolean not null default false,
  date_match boolean not null default false,
  personnel_match boolean not null default false,
  status text not null check (status in ('pending', 'passed', 'failed')),
  comments text,
  created_at timestamptz not null default now()
);

create table payments (
  id bigserial primary key,
  invoice_id bigint not null unique references invoices(id),
  approved_by_user_id bigint references users(id),
  approved_at timestamptz,
  released_by_user_id bigint references users(id),
  released_at timestamptz,
  completed_by_user_id bigint references users(id),
  completed_at timestamptz,
  reference_number text unique,
  amount numeric(12,2) not null,
  status text not null check (status in ('pending', 'approved', 'released', 'paid')),
  comments text,
  created_at timestamptz not null default now()
);

create table notifications (
  id bigserial primary key,
  recipient_user_id bigint references users(id),
  recipient_role_id bigint references roles(id),
  event_type text not null,
  channel text not null check (channel in ('email', 'in_app')),
  title text not null,
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id bigserial primary key,
  user_id bigint references users(id),
  role_id bigint references roles(id),
  location_id bigint references locations(id),
  occurred_at timestamptz not null default now(),
  ip_address inet,
  action text not null,
  entity_type text not null,
  entity_id bigint,
  old_value jsonb,
  new_value jsonb,
  comments text
);

create or replace function prevent_audit_log_mutation()
returns trigger as $$
begin
  raise exception 'audit_logs are immutable';
end;
$$ language plpgsql;

create trigger audit_logs_no_update
before update or delete on audit_logs
for each row execute function prevent_audit_log_mutation();

create index idx_users_role on users(role_id);
create index idx_locations_zone on locations(zone_id);
create index idx_work_entries_location on work_entries(location_id);
create index idx_work_entries_status on work_entries(status);
create index idx_work_entries_foreman on work_entries(created_by_user_id);
create index idx_work_entries_arborist on work_entries(assigned_arborist_user_id);
create index idx_invoices_status on invoices(status);
create index idx_payments_status on payments(status);
create index idx_audit_logs_location_time on audit_logs(location_id, occurred_at);
