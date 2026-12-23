-- VietTruyen AI – Migration 003: hỗ trợ AI (Claude qua Edge Function)
alter table story_chapters add column if not exists summary text;  -- tóm tắt chương, dùng làm ngữ cảnh nhất quán

update ai_settings set provider = 'anthropic', model = 'claude-sonnet-5-5'
  where id = 1 and (provider = 'unset' or model = 'unset');

create index if not exists ai_usage_logs_created_idx on ai_usage_logs (created_at desc);

-- Giới hạn theo ngày: sửa tại đây (0 = tắt AI cho người dùng). Đổi model: update ai_settings set model = '...';
-- update ai_settings set daily_limit_per_user = 50 where id = 1;
