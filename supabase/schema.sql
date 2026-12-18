-- ============================================================
-- Pro_Perch — схема бази Supabase
-- Виконати ОДИН раз: Supabase → SQL Editor → New query → вставити → Run
-- ============================================================

-- 1. Таблиці -------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text,
  role       text not null default 'user' check (role in ('admin','editor','user')),
  created_at timestamptz not null default now()
);

-- ролі, видані заздалегідь тим, хто ще не зареєструвався
create table if not exists public.pending_roles (
  email text primary key,
  role  text not null check (role in ('admin','editor','user'))
);

create table if not exists public.news (
  id         uuid primary key default gen_random_uuid(),
  title_ua   text not null check (char_length(title_ua) <= 140),
  title_en   text check (char_length(title_en) <= 140),
  body_ua    text not null check (char_length(body_ua) <= 4000),
  body_en    text check (char_length(body_en) <= 4000),
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.media (
  id         uuid primary key default gen_random_uuid(),
  path       text not null unique,
  section    text not null check (section in ('gallery','water','day')),
  target_id  text check (char_length(target_id) <= 80),
  caption    text check (char_length(caption) <= 200),
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  check ((section = 'gallery') = (target_id is null))
);
create index if not exists media_lookup on public.media (section, target_id, created_at desc);

-- 2. Допоміжні функції ролей --------------------------------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin','editor'));
$$;

-- 3. Автоматичний профіль і роль адміна ----------------------
-- Роль admin видається лише після ПІДТВЕРДЖЕННЯ пошти (email_confirmed_at),
-- тому ніхто не зможе "зареєструватися як ти" без доступу до твоєї скриньки.
create or replace function public.handle_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(new.email);
  v_role  text;
begin
  if tg_op = 'INSERT' then
    insert into public.profiles (id, email, role) values (new.id, v_email, 'user')
    on conflict (id) do nothing;
  end if;

  if new.email_confirmed_at is not null then
    if v_email = 'properchmail@gmail.com' then
      v_role := 'admin';
    else
      select role into v_role from public.pending_roles where email = v_email;
    end if;
    if v_role is not null then
      update public.profiles set role = v_role where id = new.id;
      delete from public.pending_roles where email = v_email;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists on_auth_user_change on auth.users;
create trigger on_auth_user_change
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.handle_user();

-- 4. Призначення ролі за email (тільки admin) ---------------
create or replace function public.set_role_by_email(p_email text, p_role text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_email text := lower(trim(p_email));
begin
  if not public.is_admin() then
    raise exception 'forbidden';
  end if;
  if p_role not in ('admin','editor','user') then
    raise exception 'invalid role';
  end if;
  if v_email = 'properchmail@gmail.com' and p_role <> 'admin' then
    raise exception 'owner role cannot be changed';
  end if;

  update public.profiles set role = p_role where email = v_email;
  if not found then
    insert into public.pending_roles (email, role) values (v_email, p_role)
    on conflict (email) do update set role = excluded.role;
  end if;
end $$;

revoke all on function public.set_role_by_email(text, text) from public, anon;
grant execute on function public.set_role_by_email(text, text) to authenticated;
revoke all on function public.is_admin() from public, anon;
revoke all on function public.is_staff() from public, anon;
grant execute on function public.is_admin(), public.is_staff() to authenticated;

-- 5. Row Level Security -------------------------------------
alter table public.profiles      enable row level security;
alter table public.pending_roles enable row level security;
alter table public.news          enable row level security;
alter table public.media         enable row level security;

-- profiles: бачиш лише себе (адмін бачить усіх); змінити роль напряму неможливо
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
revoke insert, update, delete on public.profiles from anon, authenticated;

-- pending_roles: нікому напряму (лише через функції)
revoke all on public.pending_roles from anon, authenticated;

-- news: читають усі, пишуть admin/editor
drop policy if exists news_read   on public.news;
drop policy if exists news_insert on public.news;
drop policy if exists news_update on public.news;
drop policy if exists news_delete on public.news;
create policy news_read   on public.news for select to anon, authenticated using (true);
create policy news_insert on public.news for insert to authenticated with check (public.is_staff());
create policy news_update on public.news for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy news_delete on public.news for delete to authenticated using (public.is_staff());
revoke insert, update, delete on public.news from anon;

-- media: читають усі, пишуть admin/editor
drop policy if exists media_read   on public.media;
drop policy if exists media_insert on public.media;
drop policy if exists media_delete on public.media;
create policy media_read   on public.media for select to anon, authenticated using (true);
create policy media_insert on public.media for insert to authenticated with check (public.is_staff());
create policy media_delete on public.media for delete to authenticated using (public.is_staff());
revoke insert, update, delete on public.media from anon;

-- 6. Сховище для фото ---------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public = true, file_size_limit = 8388608,
      allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "media objects read"   on storage.objects;
drop policy if exists "media objects insert" on storage.objects;
drop policy if exists "media objects delete" on storage.objects;
create policy "media objects read" on storage.objects for select to anon, authenticated
  using (bucket_id = 'media');
create policy "media objects insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_staff() and (storage.foldername(name))[1] in ('gallery','water','day'));
create policy "media objects delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_staff());

-- 7. Якщо ти вже встиг зареєструватися ДО запуску цього скрипта -------
insert into public.profiles (id, email, role)
select id, lower(email),
       case when lower(email) = 'properchmail@gmail.com' and email_confirmed_at is not null then 'admin' else 'user' end
from auth.users
on conflict (id) do nothing;

update public.profiles p set role = 'admin'
from auth.users u
where u.id = p.id and lower(u.email) = 'properchmail@gmail.com' and u.email_confirmed_at is not null;
