-- VietTruyen AI – Migration 005: quản trị, thông báo, cài đặt tài khoản
-- Mọi hàm admin_* đều kiểm tra quyền admin ngay trong cơ sở dữ liệu (không chỉ ẩn nút ở giao diện).

create or replace function require_admin() returns void language plpgsql stable security definer set search_path = public as $$
begin if not is_admin() then raise exception 'forbidden' using errcode = '42501'; end if; end $$;

create or replace function admin_log(p_action text, p_type text, p_id text, p_details jsonb default null) returns void
language sql security definer set search_path = public as $$
  insert into admin_activity_logs (admin_id, action, target_type, target_id, details) values (auth.uid(), p_action, p_type, p_id, p_details);
$$;
revoke all on function admin_log(text, text, text, jsonb) from public, anon, authenticated;

-- Tạo thông báo cho một người dùng (tôn trọng tùy chọn thông báo của họ)
create or replace function notify(p_user uuid, p_category text, p_title text, p_body text default null, p_link text default null) returns void
language plpgsql security definer set search_path = public as $$
declare prefs jsonb;
begin
  select notification_prefs into prefs from profiles where id = p_user;
  if prefs is null then return; end if;
  if coalesce((prefs ->> p_category)::boolean, true) = false then return; end if;
  insert into notifications (user_id, category, title, body, link) values (p_user, p_category, p_title, p_body, p_link);
end $$;
revoke all on function notify(uuid, text, text, text, text) from public, anon, authenticated;

create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, display_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'display_name',''), split_part(new.email,'@',1)));
  insert into user_roles (user_id, role) values (new.id, 'user');
  perform notify(new.id, 'system', 'Chào mừng bạn đến với VietTruyen AI!', 'Cảm ơn bạn đã đồng hành cùng chúng tôi. Chúc bạn có những trải nghiệm sáng tác tuyệt vời!', '/studio');
  return new;
end $$;

-- ===== Kiểm duyệt truyện =====
create or replace function admin_moderate_story(p_story uuid, p_action text, p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
declare s record;
begin
  perform require_admin();
  select id, title, author_id into s from stories where id = p_story;
  if not found then raise exception 'not_found'; end if;
  if p_action = 'approve' then
    update stories set moderation_status = 'approved', reject_reason = null where id = p_story;
    perform notify(s.author_id, 'story', 'Truyện của bạn đã được duyệt!', format('Truyện "%s" đã được duyệt. Bạn có thể bật công khai để hiển thị trên thư viện.', s.title), '/thu-vien/' || s.id);
  elsif p_action = 'reject' then
    update stories set moderation_status = 'rejected', reject_reason = coalesce(nullif(p_reason, ''), 'Không nêu lý do') where id = p_story;
    perform notify(s.author_id, 'story', 'Truyện của bạn bị từ chối', format('Truyện "%s" chưa được duyệt. Lý do: %s', s.title, coalesce(nullif(p_reason, ''), 'Không nêu lý do')), '/trinh-soan-thao/' || s.id);
  elsif p_action = 'hide' then
    update stories set moderation_status = 'hidden' where id = p_story;
    perform notify(s.author_id, 'story', 'Truyện của bạn đã bị ẩn', format('Truyện "%s" đã bị quản trị viên ẩn khỏi thư viện.', s.title), '/trinh-soan-thao/' || s.id);
  elsif p_action = 'unhide' then
    update stories set moderation_status = 'approved' where id = p_story;
  elsif p_action = 'delete' then
    delete from stories where id = p_story;
  else raise exception 'bad_action'; end if;
  insert into moderation_logs (moderator_id, target_type, target_id, action, note)
    values (auth.uid(), 'story', p_story, case when p_action = 'unhide' then 'unhide' else p_action end, nullif(p_reason, ''));
  perform admin_log('story.' || p_action, 'story', p_story::text, jsonb_build_object('title', s.title));
end $$;

create or replace function admin_moderate_rating(p_rating uuid, p_action text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform require_admin();
  if p_action = 'hide' then update story_ratings set is_hidden = true where id = p_rating;
  elsif p_action = 'unhide' then update story_ratings set is_hidden = false where id = p_rating;
  elsif p_action = 'delete' then delete from story_ratings where id = p_rating;
  else raise exception 'bad_action'; end if;
  insert into moderation_logs (moderator_id, target_type, target_id, action) values (auth.uid(), 'rating', p_rating, case p_action when 'delete' then 'delete' when 'hide' then 'hide' else 'unhide' end);
  perform admin_log('rating.' || p_action, 'rating', p_rating::text);
end $$;

create or replace function admin_resolve_report(p_report uuid, p_status text, p_hide_story boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  perform require_admin();
  if p_status not in ('resolved', 'dismissed') then raise exception 'bad_status'; end if;
  select * into r from content_reports where id = p_report;
  if not found then raise exception 'not_found'; end if;
  update content_reports set status = p_status, handled_by = auth.uid(), handled_at = now() where id = p_report;
  if p_hide_story and r.target_type = 'story' then perform admin_moderate_story(r.target_id, 'hide', 'Vi phạm theo báo cáo'); end if;
  perform admin_log('report.' || p_status, 'report', p_report::text);
end $$;

-- ===== Người dùng =====
create or replace function admin_set_user_status(p_user uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform require_admin();
  if p_status not in ('active', 'locked') then raise exception 'bad_status'; end if;
  if p_user = auth.uid() then raise exception 'self'; end if;
  update profiles set status = p_status where id = p_user;
  perform admin_log(case when p_status = 'locked' then 'user.lock' else 'user.unlock' end, 'user', p_user::text);
end $$;

create or replace function admin_set_role(p_user uuid, p_role app_role, p_grant boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform require_admin();
  if p_role = 'user' then raise exception 'bad_role'; end if;
  if p_user = auth.uid() and p_role = 'admin' and not p_grant then raise exception 'self'; end if;
  if p_grant then insert into user_roles (user_id, role) values (p_user, p_role) on conflict do nothing;
  else delete from user_roles where user_id = p_user and role = p_role; end if;
  perform admin_log(case when p_grant then 'role.grant' else 'role.revoke' end, 'user', p_user::text, jsonb_build_object('role', p_role));
end $$;

create or replace function admin_list_users(p_search text default '', p_filter text default 'all', p_limit int default 10, p_offset int default 0)
returns table (id uuid, display_name text, email text, status text, roles text[], created_at timestamptz, last_active_at timestamptz, stories_count bigint, total_views bigint, total_count bigint)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
begin
  perform require_admin();
  return query
  select p.id, p.display_name, u.email::text, p.status,
         coalesce(array(select r.role::text from user_roles r where r.user_id = p.id), '{}'),
         p.created_at, p.last_active_at,
         (select count(*) from stories s where s.author_id = p.id),
         coalesce((select sum(s.view_count) from stories s where s.author_id = p.id), 0)::bigint,
         count(*) over ()
  from profiles p join auth.users u on u.id = p.id
  where (coalesce(p_search, '') = '' or p.display_name ilike '%' || p_search || '%' or u.email ilike '%' || p_search || '%')
    and (p_filter = 'all'
      or (p_filter = 'locked' and p.status = 'locked')
      or (p_filter = 'active' and p.status = 'active')
      or (p_filter = 'admin' and exists (select 1 from user_roles r where r.user_id = p.id and r.role = 'admin'))
      or (p_filter = 'author' and exists (select 1 from stories s where s.author_id = p.id))
      or (p_filter = 'reader' and not exists (select 1 from stories s where s.author_id = p.id)))
  order by p.created_at desc
  limit least(p_limit, 100) offset greatest(p_offset, 0);
end $$;

-- ===== Thống kê =====
create or replace function admin_overview(p_days int default 7) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform require_admin();
  return jsonb_build_object(
    'users', (select count(*) from profiles),
    'stories', (select count(*) from stories),
    'authors', (select count(distinct author_id) from stories),
    'views', (select coalesce(sum(view_count), 0) from stories),
    'pending_stories', (select count(*) from stories where moderation_status = 'pending' and is_public),
    'open_reports', (select count(*) from content_reports where status = 'open'),
    'ai_24h', (select jsonb_build_object('total', count(*), 'success', count(*) filter (where status = 'success'))
               from ai_usage_logs where created_at > now() - interval '24 hours' and feature <> 'ping'),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d::date,
                'users', (select count(*) from profiles where created_at::date = d::date),
                'stories', (select count(*) from stories where created_at::date = d::date),
                'ai', (select count(*) from ai_usage_logs where created_at::date = d::date and feature <> 'ping')) order by d), '[]'::jsonb)
              from generate_series(current_date - (p_days - 1), current_date, interval '1 day') d));
end $$;

create or replace function admin_ai_stats(p_days int default 7) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform require_admin();
  return (with l as (select * from ai_usage_logs where created_at > now() - make_interval(days => p_days) and feature <> 'ping')
    select jsonb_build_object(
      'total', count(*), 'success', count(*) filter (where status = 'success'), 'errors', count(*) filter (where status = 'error'),
      'limited', count(*) filter (where status = 'rate_limited'),
      'avg_latency', coalesce(round(avg(latency_ms) filter (where status = 'success')), 0),
      'tokens_in', coalesce(sum(tokens_in), 0), 'tokens_out', coalesce(sum(tokens_out), 0),
      'by_feature', (select coalesce(jsonb_agg(jsonb_build_object('feature', feature, 'n', n)), '[]'::jsonb) from (select feature, count(*) n from l group by feature order by n desc) f),
      'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d::date, 'n', (select count(*) from l where created_at::date = d::date)) order by d), '[]'::jsonb)
                from generate_series(current_date - (p_days - 1), current_date, interval '1 day') d))
    from l);
end $$;

-- Thông báo hệ thống gửi tới mọi người dùng đang hoạt động (tôn trọng tùy chọn thông báo)
create or replace function admin_broadcast(p_title text, p_body text) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  perform require_admin();
  if char_length(coalesce(trim(p_title), '')) = 0 then raise exception 'empty_title'; end if;
  insert into notifications (user_id, category, title, body)
    select id, 'system', left(p_title, 200), left(p_body, 2000) from profiles
    where status = 'active' and coalesce((notification_prefs ->> 'system')::boolean, true);
  get diagnostics n = row_count;
  perform admin_log('broadcast', 'system', null, jsonb_build_object('title', p_title, 'recipients', n));
  return n;
end $$;

-- ===== Người dùng tự xóa tài khoản =====
create or replace function delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'unauthorized'; end if;
  if is_admin() and (select count(*) from user_roles where role = 'admin') <= 1 then raise exception 'last_admin'; end if;
  delete from storage.objects where bucket_id = 'user-images' and (storage.foldername(name))[1] = uid::text;
  delete from auth.users where id = uid;
end $$;
revoke all on function delete_my_account() from public, anon;
grant execute on function delete_my_account() to authenticated;
