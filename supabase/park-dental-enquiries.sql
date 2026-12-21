-- Run only in a dedicated Park Dental project.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  patient_name text not null check (char_length(patient_name) between 2 and 100),
  patient_phone text not null check (patient_phone ~ '^[0-9]{10}$'),
  service text not null,
  preferred_doctor text not null,
  preferred_date date,
  preferred_time text,
  patient_notes text,
  contact_method text not null check (contact_method in ('whatsapp', 'callback')),
  status text not null default 'new' check (status in ('new', 'contacted', 'confirmed', 'visited', 'cancelled', 'no_response')),
  source text not null default 'website',
  gclid text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  constraint patient_notes_length check (patient_notes is null or char_length(patient_notes) <= 1000)
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
