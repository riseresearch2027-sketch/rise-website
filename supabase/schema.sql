-- Tables for the enquiry form, newsletter sign-up, and Fellowship and Careers forms.
-- Only needed if RISE stores submissions in Supabase. Run once in the SQL Editor.
-- Row level security is on with no policies, so only the site's server key can
-- read or write these tables.

create table if not exists public.briefing_requests (
  id bigint generated always as identity primary key,
  reference_id text not null,
  full_name text not null,
  contact_info text not null,
  designation text,
  role_type text,
  constituency_state text not null,
  election_type text,
  engagement_mode text,
  scope text not null,
  message text not null,
  consent_given boolean not null,
  language text not null,
  created_at timestamptz not null default now()
);

-- For a table created before contact details were stored.
alter table public.briefing_requests add column if not exists contact_info text;
alter table public.briefing_requests add column if not exists role_type text;
alter table public.briefing_requests add column if not exists election_type text;
alter table public.briefing_requests add column if not exists engagement_mode text;

create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  language text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('fellowship', 'careers')),
  full_name text not null,
  phone text not null,
  email text not null,
  location text not null,
  background text not null,
  interest text not null,
  link text,
  message text not null,
  consent_given boolean not null,
  language text not null,
  created_at timestamptz not null default now()
);

alter table public.briefing_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.applications enable row level security;
grant select, insert, update, delete on public.briefing_requests, public.newsletter_subscribers, public.applications to service_role;
