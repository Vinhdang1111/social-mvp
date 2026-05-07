-- ============================================================
-- BuildOS — Supabase Schema
-- Chạy file này trong SQL Editor của Supabase dashboard
-- ============================================================

-- 1. Bảng profiles (thông tin người dùng)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null default 'Builder',
  path text not null default 'Tiếp Thị Liên Kết',
  identity text not null default 'Digital Builder',
  level int not null default 1,
  xp int not null default 0,
  streak int not null default 0,
  earnings decimal(10,2) not null default 0,
  last_active date default current_date,
  created_at timestamptz default now()
);

-- 2. Bảng missions (nhiệm vụ hàng ngày)
create table if not exists public.missions (
  id bigserial primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  task text not null,
  xp int not null default 10,
  done boolean not null default false,
  time_est text default '15 phút',
  date date not null default current_date,
  created_at timestamptz default now()
);

-- 3. Bảng posts (bài đăng cộng đồng)
create table if not exists public.posts (
  id bigserial primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  type text not null default 'progress', -- win | progress | struggle
  likes int not null default 0,
  author_name text not null,
  author_identity text not null,
  author_streak int not null default 0,
  created_at timestamptz default now()
);

-- 4. Bảng post_likes (lượt thích bài đăng)
create table if not exists public.post_likes (
  id bigserial primary key,
  post_id bigint references public.posts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  unique(post_id, user_id)
);

-- 5. Bảng journals (nhật ký hàng ngày)
create table if not exists public.journals (
  id bigserial primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  mood int, -- 0-4
  date date not null default current_date,
  created_at timestamptz default now(),
  unique(user_id, date)
);

-- ============================================================
-- Row Level Security (RLS) — Bảo mật dữ liệu
-- ============================================================

alter table public.profiles enable row level security;
alter table public.missions enable row level security;
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.journals enable row level security;

-- Profiles: người dùng chỉ đọc/sửa profile của mình
create policy "profiles_select" on public.profiles for select using (true);
create policy "profiles_insert" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update" on public.profiles for update using (auth.uid() = id);

-- Missions: chỉ xem/sửa missions của mình
create policy "missions_all" on public.missions for all using (auth.uid() = user_id);

-- Posts: mọi người đều đọc được, chỉ tác giả mới sửa/xóa
create policy "posts_select" on public.posts for select using (true);
create policy "posts_insert" on public.posts for insert with check (auth.uid() = user_id);
create policy "posts_update" on public.posts for update using (auth.uid() = user_id);
create policy "posts_delete" on public.posts for delete using (auth.uid() = user_id);

-- Post likes: mọi người đều xem được
create policy "likes_select" on public.post_likes for select using (true);
create policy "likes_insert" on public.post_likes for insert with check (auth.uid() = user_id);
create policy "likes_delete" on public.post_likes for delete using (auth.uid() = user_id);

-- Journals: chỉ xem/sửa journal của mình
create policy "journals_all" on public.journals for all using (auth.uid() = user_id);

-- ============================================================
-- Trigger: tự động tạo profile khi user đăng ký
-- ============================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', 'Builder'));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- Seed data: nhiệm vụ mẫu (tùy chọn)
-- ============================================================
-- Bạn có thể thêm dữ liệu mẫu ở đây nếu muốn
