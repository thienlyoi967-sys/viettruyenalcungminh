-- VietTruyen AI – Migration 001: schema + RLS (Supabase / PostgreSQL)
-- Chạy trong Supabase SQL Editor. Không có bảng cộng đồng, VIP, thanh toán, điểm thưởng.

create extension if not exists pgcrypto;
create type app_role as enum ('user', 'author', 'admin');

-- ========== BẢNG ==========
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (username ~ '^[a-zA-Z0-9_]{3,30}$'),
  display_name text not null check (char_length(display_name) between 1 and 60),
  avatar_url text,
  bio text check (char_length(bio) <= 500),
  status text not null default 'active' check (status in ('active','locked')),
  theme text not null default 'light' check (theme in ('light','dark')),
  language text not null default 'vi',
  notification_prefs jsonb not null default '{"system":true,"account":true,"story":true,"writing":true,"ai":true}',
  privacy jsonb not null default '{"show_profile":true}',
  last_active_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table user_roles (
  user_id uuid not null references profiles(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table story_categories (
  id serial primary key,
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table story_tags (
  id serial primary key,
  name text not null unique,
  created_at timestamptz not null default now()
);

create table fictional_worlds (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  description text,
  map_url text,
  magic_system text,
  world_rules text,
  races jsonb not null default '[]',
  civilizations jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table stories (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  summary text,
  cover_url text,
  category_id int references story_categories(id) on delete set null,
  writing_style text,
  setting text,
  conflict text,
  plot_outline text,
  planned_chapters int check (planned_chapters between 1 and 500),
  progress_status text not null default 'writing' check (progress_status in ('writing','completed')),
  moderation_status text not null default 'pending' check (moderation_status in ('pending','approved','rejected','hidden')),
  reject_reason text,
  is_public boolean not null default false,
  world_id uuid references fictional_worlds(id) on delete set null,
  view_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table story_chapters (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references stories(id) on delete cascade,
  chapter_no int not null check (chapter_no > 0),
  title text not null,
  content text not null default '',
  word_count int not null default 0,
  is_draft boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (story_id, chapter_no)
);

-- Bảng phụ cho "lịch sử chỉnh sửa / khôi phục phiên bản"
create table chapter_versions (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references story_chapters(id) on delete cascade,
  title text not null,
  content text not null,
  word_count int not null default 0,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table story_tag_relations (
  story_id uuid not null references stories(id) on delete cascade,
  tag_id int not null references story_tags(id) on delete cascade,
  primary key (story_id, tag_id)
);

create table characters (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) on delete cascade,
  story_id uuid references stories(id) on delete set null,
  name text not null check (char_length(name) between 1 and 100),
  gender text check (gender in ('male','female','other')),
  appearance text,
  age_in_story int check (age_in_story >= 0),
  personality text,
  biography text,
  abilities text,
  strengths text,
  weaknesses text,
  role text not null default 'supporting' check (role in ('main','supporting','special')),
  avatar_url text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table character_relations (
  id uuid primary key default gen_random_uuid(),
  character_a uuid not null references characters(id) on delete cascade,
  character_b uuid not null references characters(id) on delete cascade,
  relation_type text not null,
  description text,
  created_at timestamptz not null default now(),
  check (character_a <> character_b),
  unique (character_a, character_b, relation_type)
);

create table world_locations (
  id uuid primary key default gen_random_uuid(),
  world_id uuid not null references fictional_worlds(id) on delete cascade,
  parent_id uuid references world_locations(id) on delete set null,
  kind text not null check (kind in ('region','kingdom','city','landmark')),
  name text not null,
  description text,
  pos_x numeric, pos_y numeric,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table world_history (
  id uuid primary key default gen_random_uuid(),
  world_id uuid not null references fictional_worlds(id) on delete cascade,
  era text,
  title text not null,
  description text,
  event_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table reading_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  story_id uuid not null references stories(id) on delete cascade,
  chapter_id uuid references story_chapters(id) on delete set null,
  last_read_at timestamptz not null default now(),
  unique (user_id, story_id)
);

create table favorite_stories (
  user_id uuid not null references profiles(id) on delete cascade,
  story_id uuid not null references stories(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, story_id)
);

create table story_ratings (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references stories(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text check (char_length(comment) <= 2000),
  is_hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (story_id, user_id)
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  category text not null check (category in ('system','account','story','writing','ai')),
  title text not null,
  body text,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Không lưu API key ở đây: key nằm trong biến môi trường / secret của Edge Function.
create table ai_settings (
  id int primary key default 1 check (id = 1),
  provider text not null default 'unset',
  model text not null default 'unset',
  daily_limit_per_user int not null default 50 check (daily_limit_per_user >= 0),
  features_enabled jsonb not null default '{"idea":true,"plot":true,"character":true,"world":true,"chapter":true,"continue":true,"edit":true,"dialogue":true,"consistency":true,"summary":true}',
  updated_by uuid references profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table ai_usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  feature text not null,
  provider text,
  model text,
  status text not null check (status in ('success','error','rate_limited')),
  latency_ms int,
  tokens_in int,
  tokens_out int,
  error_message text,
  created_at timestamptz not null default now()
);

create table ai_generation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  story_id uuid references stories(id) on delete cascade,
  feature text not null,
  prompt text not null,
  output text,
  created_at timestamptz not null default now()
);

create table content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references profiles(id) on delete set null,
  target_type text not null check (target_type in ('story','chapter','rating')),
  target_id uuid not null,
  reason text not null check (char_length(reason) between 1 and 1000),
  status text not null default 'open' check (status in ('open','resolved','dismissed')),
  handled_by uuid references profiles(id) on delete set null,
  handled_at timestamptz,
  created_at timestamptz not null default now()
);

create table moderation_logs (
  id uuid primary key default gen_random_uuid(),
  moderator_id uuid references profiles(id) on delete set null,
  target_type text not null,
  target_id uuid not null,
  action text not null check (action in ('approve','reject','hide','unhide','delete','edit')),
  note text,
  created_at timestamptz not null default now()
);

create table system_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references profiles(id) on delete set null,
  action text not null,
  target_type text,
  target_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

-- ========== INDEX ==========
create index on stories (author_id);
create index on stories (category_id);
create index on stories (moderation_status, is_public, created_at desc);
create index on story_chapters (story_id, chapter_no);
create index on chapter_versions (chapter_id, created_at desc);
create index on characters (owner_id);
create index on characters (story_id);
create index on fictional_worlds (owner_id);
create index on world_locations (world_id);
create index on world_history (world_id, event_order);
create index on reading_history (user_id, last_read_at desc);
create index on story_ratings (story_id);
create index on notifications (user_id, is_read, created_at desc);
create index on ai_usage_logs (user_id, created_at desc);
create index on ai_generation_history (user_id, created_at desc);
create index on content_reports (status, created_at desc);
create index on moderation_logs (target_id);
create index on admin_activity_logs (created_at desc);

-- ========== HÀM HỖ TRỢ ==========
create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid() and role = 'admin');
$$;

create or replace function owns_story(sid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from stories where id = sid and author_id = auth.uid());
$$;

create or replace function owns_chapter(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from story_chapters c join stories s on s.id = c.story_id
                 where c.id = cid and s.author_id = auth.uid());
$$;

create or replace function owns_character(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from characters where id = cid and owner_id = auth.uid());
$$;

create or replace function owns_world(wid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from fictional_worlds where id = wid and owner_id = auth.uid());
$$;

create or replace function story_is_public(sid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from stories where id = sid and is_public and moderation_status = 'approved');
$$;

create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['profiles','fictional_worlds','stories','story_chapters','characters',
    'world_locations','world_history','story_ratings','ai_settings','system_settings']
  loop
    execute format('create trigger trg_touch before update on %I for each row execute function touch_updated_at()', t);
  end loop;
end $$;

-- Tạo profile + vai trò 'user' khi đăng ký. Admin chỉ cấp thủ công bằng SQL / service role.
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, display_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'display_name',''), split_part(new.email,'@',1)));
  insert into user_roles (user_id, role) values (new.id, 'user');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- Người dùng thường không được tự đổi trạng thái khóa tài khoản
create or replace function guard_profile() returns trigger language plpgsql as $$
begin
  if not is_admin() and auth.uid() is not null then new.status = old.status; end if;
  return new;
end $$;
create trigger trg_guard_profile before update on profiles
  for each row execute function guard_profile();

-- Tác giả không được tự duyệt truyện hay sửa lượt đọc
create or replace function guard_story() returns trigger language plpgsql as $$
begin
  if auth.uid() is null or is_admin() then return new; end if;
  if tg_op = 'INSERT' then
    new.moderation_status = 'pending'; new.reject_reason = null; new.view_count = 0;
  else
    new.moderation_status = old.moderation_status;
    new.reject_reason = old.reject_reason;
    new.view_count = old.view_count;
    new.author_id = old.author_id;
  end if;
  return new;
end $$;
create trigger trg_guard_story before insert or update on stories
  for each row execute function guard_story();

-- Hồ sơ công khai tối thiểu (tên tác giả hiển thị trong thư viện)
create view public_profiles as
  select id, display_name, avatar_url, bio from profiles
  where status = 'active' and coalesce((privacy->>'show_profile')::boolean, true);
grant select on public_profiles to anon, authenticated;

-- ========== RLS ==========
do $$
declare t text;
begin
  foreach t in array array['profiles','user_roles','story_categories','story_tags','fictional_worlds',
    'stories','story_chapters','chapter_versions','story_tag_relations','characters','character_relations',
    'world_locations','world_history','reading_history','favorite_stories','story_ratings','notifications',
    'ai_settings','ai_usage_logs','ai_generation_history','content_reports','moderation_logs',
    'system_settings','admin_activity_logs']
  loop
    execute format('alter table %I enable row level security', t);
  end loop;
end $$;

-- profiles
create policy profiles_select on profiles for select using (id = auth.uid() or is_admin());
create policy profiles_update on profiles for update using (id = auth.uid() or is_admin())
  with check (id = auth.uid() or is_admin());
create policy profiles_delete on profiles for delete using (id = auth.uid() or is_admin());

-- user_roles: chỉ admin được ghi; người dùng chỉ đọc vai trò của mình
create policy roles_select on user_roles for select using (user_id = auth.uid() or is_admin());
create policy roles_admin_write on user_roles for all using (is_admin()) with check (is_admin());

-- danh mục / tag
create policy cat_select on story_categories for select using (true);
create policy cat_admin on story_categories for all using (is_admin()) with check (is_admin());
create policy tag_select on story_tags for select using (true);
create policy tag_admin on story_tags for all using (is_admin()) with check (is_admin());

-- stories
create policy stories_select on stories for select
  using (author_id = auth.uid() or is_admin() or (is_public and moderation_status = 'approved'));
create policy stories_insert on stories for insert with check (author_id = auth.uid());
create policy stories_update on stories for update using (author_id = auth.uid() or is_admin())
  with check (author_id = auth.uid() or is_admin());
create policy stories_delete on stories for delete using (author_id = auth.uid() or is_admin());

-- chapters
create policy chapters_select on story_chapters for select
  using (owns_story(story_id) or is_admin() or (not is_draft and story_is_public(story_id)));
create policy chapters_write on story_chapters for all
  using (owns_story(story_id) or is_admin()) with check (owns_story(story_id) or is_admin());

create policy versions_owner on chapter_versions for all
  using (owns_chapter(chapter_id) or is_admin()) with check (owns_chapter(chapter_id) or is_admin());

create policy tagrel_select on story_tag_relations for select
  using (owns_story(story_id) or is_admin() or story_is_public(story_id));
create policy tagrel_write on story_tag_relations for all
  using (owns_story(story_id) or is_admin()) with check (owns_story(story_id) or is_admin());

-- characters
create policy chars_owner on characters for all
  using (owner_id = auth.uid() or is_admin()) with check (owner_id = auth.uid() or is_admin());
create policy charrel_owner on character_relations for all
  using (owns_character(character_a) or is_admin())
  with check ((owns_character(character_a) and owns_character(character_b)) or is_admin());

-- worlds
create policy worlds_owner on fictional_worlds for all
  using (owner_id = auth.uid() or is_admin()) with check (owner_id = auth.uid() or is_admin());
create policy loc_owner on world_locations for all
  using (owns_world(world_id) or is_admin()) with check (owns_world(world_id) or is_admin());
create policy hist_owner on world_history for all
  using (owns_world(world_id) or is_admin()) with check (owns_world(world_id) or is_admin());

-- đọc truyện
create policy reading_owner on reading_history for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy fav_owner on favorite_stories for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- đánh giá
create policy rating_select on story_ratings for select
  using ((not is_hidden and story_is_public(story_id)) or user_id = auth.uid() or is_admin());
create policy rating_insert on story_ratings for insert
  with check (user_id = auth.uid() and story_is_public(story_id));
create policy rating_update on story_ratings for update
  using (user_id = auth.uid() or is_admin()) with check (user_id = auth.uid() or is_admin());
create policy rating_delete on story_ratings for delete using (user_id = auth.uid() or is_admin());

-- thông báo: người dùng đọc/đánh dấu/xóa của mình; tạo thông báo qua service role hoặc admin
create policy notif_select on notifications for select using (user_id = auth.uid());
create policy notif_update on notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy notif_delete on notifications for delete using (user_id = auth.uid());
create policy notif_admin_insert on notifications for insert with check (is_admin());

-- AI: cấu hình + nhật ký chỉ admin; ghi nhật ký bằng Edge Function (service role)
create policy ai_settings_admin on ai_settings for all using (is_admin()) with check (is_admin());
create policy ai_usage_select on ai_usage_logs for select using (user_id = auth.uid() or is_admin());
create policy ai_hist_select on ai_generation_history for select using (user_id = auth.uid() or is_admin());
create policy ai_hist_delete on ai_generation_history for delete using (user_id = auth.uid());

-- báo cáo & kiểm duyệt
create policy reports_insert on content_reports for insert with check (reporter_id = auth.uid());
create policy reports_select on content_reports for select using (reporter_id = auth.uid() or is_admin());
create policy reports_admin_update on content_reports for update using (is_admin()) with check (is_admin());
create policy modlogs_admin on moderation_logs for all using (is_admin()) with check (is_admin());
create policy sysset_admin on system_settings for all using (is_admin()) with check (is_admin());
create policy adminlogs_admin on admin_activity_logs for all using (is_admin()) with check (is_admin());

-- ========== DỮ LIỆU KHỞI TẠO (danh mục thể loại, không phải dữ liệu giả) ==========
insert into story_categories (name, slug) values
  ('Fantasy','fantasy'),('Hành động','hanh-dong'),('Tình cảm','tinh-cam'),
  ('Khoa học viễn tưởng','khoa-hoc-vien-tuong'),('Trinh thám','trinh-tham'),
  ('Phiêu lưu','phieu-luu'),('Hài hước','hai-huoc'),('Kinh dị','kinh-di'),
  ('Học đường','hoc-duong'),('Tiên hiệp','tien-hiep')
on conflict do nothing;
insert into ai_settings (id) values (1) on conflict do nothing;

-- Cấp quyền Admin đầu tiên (chạy thủ công, thay email của bạn):
-- insert into user_roles (user_id, role)
--   select id, 'admin' from auth.users where email = 'email-cua-ban@example.com';
