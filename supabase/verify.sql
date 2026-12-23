-- Chạy sau khi áp dụng 001–006 để tự kiểm tra cơ sở dữ liệu. Mỗi truy vấn nên trả về 0 dòng (trừ truy vấn 4).

-- 1) Bảng public chưa bật RLS (mong đợi: 0 dòng)
select tablename from pg_tables where schemaname = 'public' and not rowsecurity;

-- 2) Bảng bắt buộc còn thiếu (mong đợi: 0 dòng)
select t as thieu from unnest(array['profiles','user_roles','stories','story_chapters','story_categories','story_tags','story_tag_relations',
  'characters','character_relations','fictional_worlds','world_locations','world_history','reading_history','favorite_stories','story_ratings',
  'notifications','ai_usage_logs','ai_settings','ai_generation_history','content_reports','moderation_logs','system_settings','admin_activity_logs']) t
except select tablename from pg_tables where schemaname = 'public';

-- 3) Bảng thuộc nhóm bị cấm (cộng đồng, VIP, thanh toán, điểm thưởng…) (mong đợi: 0 dòng)
select tablename from pg_tables where schemaname = 'public'
  and tablename ~* '(vip|premium|payment|subscription|billing|community|forum|friend|follow|chat|reward|points|order)';

-- 4) Số chính sách RLS trên mỗi bảng (mỗi bảng nên có ít nhất 1)
select tablename, count(*) as so_chinh_sach from pg_policies where schemaname = 'public' group by 1 order by 1;

-- 5) Bảng có RLS bật nhưng không có chính sách nào (chỉ service role truy cập được; mong đợi: 0 dòng)
select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity
  and not exists (select 1 from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname);

-- 6) Hàm admin_* mà vai trò anon còn gọi được (mong đợi: 0 dòng)
select proname from pg_proc where pronamespace = 'public'::regnamespace and proname like 'admin\_%' and has_function_privilege('anon', oid, 'execute');

-- 7) Bản ghi cấu hình AI (mong đợi: 1 dòng, model khác 'unset')
select provider, model, daily_limit_per_user from ai_settings;

-- 8) Người dùng có quyền admin (mong đợi: ít nhất 1 sau khi bạn cấp quyền)
select u.email from user_roles r join auth.users u on u.id = r.user_id where r.role = 'admin';
