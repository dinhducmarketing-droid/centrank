-- ============================================================
-- Centrank — Schema Supabase (Postgres)
-- Chạy trong Supabase Dashboard > SQL Editor
-- Mô hình đa tenant: mỗi "organization" là 1 khách hàng SaaS.
-- Cách ly dữ liệu bằng Row Level Security (RLS).
-- ============================================================

-- ---------- Tổ chức (khách hàng) & thành viên ----------
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  plan text not null default 'free',           -- free | pro | agency
  created_at timestamptz not null default now()
);

create table if not exists org_members (
  org_id uuid not null references organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner',           -- owner | admin | member
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

-- Hàm tiện ích: user hiện tại có thuộc org này không
create or replace function is_org_member(target_org uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from org_members m
    where m.org_id = target_org and m.user_id = auth.uid()
  );
$$;

-- ---------- Project (website) ----------
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  domain text not null,
  name text not null,
  country text not null default 'vn',
  language text not null default 'vi',
  created_at timestamptz not null default now()
);

-- ---------- Kết nối Google ----------
create table if not exists integrations (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  type text not null,                           -- gsc | ga4 | google_ads
  status text not null default 'connected',     -- connected | expired | error
  account_label text,
  refresh_token_enc text,                       -- refresh token đã mã hoá
  meta jsonb default '{}'::jsonb,               -- vd: site_url, property_id
  created_at timestamptz not null default now(),
  unique (project_id, type)
);

-- ---------- Từ khóa & lịch sử thứ hạng ----------
create table if not exists keywords (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  term text not null,
  location text not null default 'Vietnam',
  device text not null default 'desktop',       -- desktop | mobile
  created_at timestamptz not null default now()
);

create table if not exists rank_snapshots (
  id uuid primary key default gen_random_uuid(),
  keyword_id uuid not null references keywords(id) on delete cascade,
  position numeric,                             -- vị trí trung bình (GSC)
  url text,
  clicks integer,
  impressions integer,
  checked_at timestamptz not null default now()
);
create index if not exists idx_rank_snapshots_keyword on rank_snapshots(keyword_id, checked_at desc);

-- ---------- Bài viết AI ----------
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  keywords text[] not null default '{}',
  meta_description text,
  body text not null default '',
  status text not null default 'draft',         -- draft | reviewing | published
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Số liệu tổng hợp theo ngày (dashboard) ----------
create table if not exists metrics_daily (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  source text not null,                         -- gsc | ga4 | google_ads
  date date not null,
  clicks integer default 0,
  impressions integer default 0,
  users integer default 0,
  cost numeric default 0,
  unique (project_id, source, date)
);

-- ============================================================
-- Bật RLS + policy: chỉ thành viên của org mới thấy dữ liệu
-- ============================================================
alter table organizations enable row level security;
alter table org_members   enable row level security;
alter table projects      enable row level security;
alter table integrations  enable row level security;
alter table keywords      enable row level security;
alter table rank_snapshots enable row level security;
alter table articles      enable row level security;
alter table metrics_daily enable row level security;

-- (drop policy if exists ... trước mỗi create → chạy lại nhiều lần không lỗi)

-- Org: thành viên xem được org của mình
drop policy if exists "org_select" on organizations;
create policy "org_select" on organizations for select using (is_org_member(id));

-- Thành viên tự xem membership của mình
drop policy if exists "members_select" on org_members;
create policy "members_select" on org_members for select using (user_id = auth.uid());

-- Project & mọi bảng con: kiểm tra qua org
drop policy if exists "projects_all" on projects;
create policy "projects_all" on projects for all
  using (is_org_member(org_id)) with check (is_org_member(org_id));

drop policy if exists "integrations_all" on integrations;
create policy "integrations_all" on integrations for all
  using (is_org_member((select org_id from projects p where p.id = project_id)))
  with check (is_org_member((select org_id from projects p where p.id = project_id)));

drop policy if exists "keywords_all" on keywords;
create policy "keywords_all" on keywords for all
  using (is_org_member((select org_id from projects p where p.id = project_id)))
  with check (is_org_member((select org_id from projects p where p.id = project_id)));

drop policy if exists "articles_all" on articles;
create policy "articles_all" on articles for all
  using (is_org_member((select org_id from projects p where p.id = project_id)))
  with check (is_org_member((select org_id from projects p where p.id = project_id)));

drop policy if exists "metrics_all" on metrics_daily;
create policy "metrics_all" on metrics_daily for all
  using (is_org_member((select org_id from projects p where p.id = project_id)))
  with check (is_org_member((select org_id from projects p where p.id = project_id)));

drop policy if exists "ranks_all" on rank_snapshots;
create policy "ranks_all" on rank_snapshots for all
  using (is_org_member((select p.org_id from keywords k join projects p on p.id = k.project_id where k.id = keyword_id)))
  with check (is_org_member((select p.org_id from keywords k join projects p on p.id = k.project_id where k.id = keyword_id)));

-- ============================================================
-- Tự tạo organization khi có user mới đăng ký
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare new_org uuid;
begin
  insert into public.organizations (name)
    values (coalesce(new.email, 'My Workspace'))
    returning id into new_org;
  insert into public.org_members (org_id, user_id, role)
    values (new_org, new.id, 'owner');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Super-admin (chủ hệ thống)
-- ============================================================
create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table admins enable row level security;

-- Mỗi user chỉ tự xem được dòng admin của chính mình (đủ để app kiểm tra quyền)
drop policy if exists "admins_self" on admins;
create policy "admins_self" on admins for select using (user_id = auth.uid());

-- Hàm kiểm tra: user hiện tại có phải admin không
create or replace function is_admin()
returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- ĐỂ CẤP QUYỀN ADMIN cho tài khoản của bạn, chạy (thay email):
--   insert into admins (user_id)
--   select id from auth.users where email = 'ban@example.com'
--   on conflict do nothing;
