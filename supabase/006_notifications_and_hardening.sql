-- VietTruyen AI – Migration 006: nguồn thông báo "Sáng tác"/"Truyện" + siết quyền gọi hàm quản trị

-- Thông báo khi tác giả đánh dấu hoàn thành truyện (loại: Sáng tác)
create or replace function trg_story_completed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.progress_status = 'completed' and old.progress_status is distinct from 'completed' then
    perform notify(new.author_id, 'writing', 'Chúc mừng! Bạn đã hoàn thành một tác phẩm',
      format('Truyện "%s" đã được đánh dấu hoàn thành.', new.title), '/thu-vien/' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists story_completed on stories;
create trigger story_completed after update of progress_status on stories for each row execute function trg_story_completed();

-- Thông báo khi truyện nhận đánh giá mới (loại: Truyện)
create or replace function trg_rating_notify() returns trigger
language plpgsql security definer set search_path = public as $$
declare s record;
begin
  select author_id, title into s from stories where id = new.story_id;
  if s.author_id is not null and s.author_id <> new.user_id then
    perform notify(s.author_id, 'story', 'Truyện của bạn có đánh giá mới',
      format('Truyện "%s" vừa nhận được %s sao.', s.title, new.rating), '/thu-vien/' || new.story_id);
  end if;
  return new;
end $$;
drop trigger if exists rating_notify on story_ratings;
create trigger rating_notify after insert on story_ratings for each row execute function trg_rating_notify();

-- Hàm quản trị chỉ dành cho người đã đăng nhập (và vẫn tự kiểm tra quyền admin bên trong)
revoke all on function require_admin() from public, anon;
revoke all on function admin_moderate_story(uuid, text, text) from public, anon;
revoke all on function admin_moderate_rating(uuid, text) from public, anon;
revoke all on function admin_resolve_report(uuid, text, boolean) from public, anon;
revoke all on function admin_set_user_status(uuid, text) from public, anon;
revoke all on function admin_set_role(uuid, app_role, boolean) from public, anon;
revoke all on function admin_list_users(text, text, int, int) from public, anon;
revoke all on function admin_overview(int) from public, anon;
revoke all on function admin_ai_stats(int) from public, anon;
revoke all on function admin_broadcast(text, text) from public, anon;
grant execute on function admin_moderate_story(uuid, text, text), admin_moderate_rating(uuid, text), admin_resolve_report(uuid, text, boolean),
  admin_set_user_status(uuid, text), admin_set_role(uuid, app_role, boolean), admin_list_users(text, text, int, int),
  admin_overview(int), admin_ai_stats(int), admin_broadcast(text, text) to authenticated;
