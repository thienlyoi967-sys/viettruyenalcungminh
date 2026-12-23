-- VietTruyen AI – Migration 004: thư viện & đọc truyện

-- Thống kê công khai của từng truyện (chỉ truyện đã duyệt và công khai)
create or replace view story_stats as
  select s.id as story_id,
         coalesce(round(avg(r.rating) filter (where not r.is_hidden), 2), 0) as avg_rating,
         count(r.id) filter (where not r.is_hidden) as rating_count,
         (select count(*) from story_chapters c where c.story_id = s.id and not c.is_draft) as chapter_count
  from stories s left join story_ratings r on r.story_id = s.id
  where s.is_public and s.moderation_status = 'approved'
  group by s.id;
grant select on story_stats to authenticated;

-- Cho phép hàm hệ thống (record_read) cập nhật lượt đọc, người dùng thường vẫn không sửa được
create or replace function guard_story() returns trigger language plpgsql as $$
begin
  if auth.uid() is null or is_admin() or current_setting('app.bypass_guard', true) = '1' then return new; end if;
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

-- Ghi nhận lịch sử đọc + tăng lượt đọc (tối đa 1 lần / người / truyện / 12 giờ, không tính tác giả)
create or replace function record_read(p_story uuid, p_chapter uuid) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); prev timestamptz;
begin
  if uid is null then return; end if;
  if not exists (select 1 from stories where id = p_story and is_public and moderation_status = 'approved' and author_id <> uid) then return; end if;
  if not exists (select 1 from story_chapters where id = p_chapter and story_id = p_story and not is_draft) then return; end if;
  select last_read_at into prev from reading_history where user_id = uid and story_id = p_story;
  insert into reading_history (user_id, story_id, chapter_id, last_read_at) values (uid, p_story, p_chapter, now())
    on conflict (user_id, story_id) do update set chapter_id = excluded.chapter_id, last_read_at = now();
  if prev is null or prev < now() - interval '12 hours' then
    perform set_config('app.bypass_guard', '1', true);
    update stories set view_count = view_count + 1 where id = p_story;
  end if;
end $$;
revoke all on function record_read(uuid, uuid) from public;
grant execute on function record_read(uuid, uuid) to authenticated;
