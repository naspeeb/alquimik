-- Alquimik: copia del progreso en la nube con código de recuperación privado
create table if not exists public.alq_backup(
  code_hash text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.alq_backup enable row level security;
revoke all on public.alq_backup from anon, authenticated;

create or replace function public.alq_backup_save(p_code text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_code is null or length(p_code) < 20 or p_data is null or pg_column_size(p_data) > 3000000 then
    raise exception 'respaldo no válido';
  end if;
  insert into public.alq_backup(code_hash, data, updated_at)
  values (encode(sha256(convert_to(p_code, 'UTF8')), 'hex'), p_data, now())
  on conflict (code_hash) do update set data = excluded.data, updated_at = now();
  return true;
end $$;

create or replace function public.alq_backup_load(p_code text)
returns jsonb language sql security definer set search_path = public as $$
  select data from public.alq_backup
  where code_hash = encode(sha256(convert_to(coalesce(p_code, ''), 'UTF8')), 'hex');
$$;

grant execute on function public.alq_backup_save(text, jsonb) to anon;
grant execute on function public.alq_backup_load(text) to anon;

-- Copia ligada a la cuenta Google (Supabase Auth)
create table if not exists public.alq_backup_user(
  uid uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.alq_backup_user enable row level security;
revoke all on public.alq_backup_user from anon, authenticated;

create or replace function public.alq_backup_save_me(p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  if p_data is null or pg_column_size(p_data) > 3000000 then raise exception 'respaldo no válido'; end if;
  insert into public.alq_backup_user(uid, data, updated_at) values (auth.uid(), p_data, now())
  on conflict (uid) do update set data = excluded.data, updated_at = now();
  return true;
end $$;

create or replace function public.alq_backup_load_me()
returns jsonb language sql security definer set search_path = public as $$
  select data from public.alq_backup_user where uid = auth.uid();
$$;

revoke execute on function public.alq_backup_save_me(jsonb) from public, anon;
revoke execute on function public.alq_backup_load_me() from public, anon;
grant execute on function public.alq_backup_save_me(jsonb) to authenticated;
grant execute on function public.alq_backup_load_me() to authenticated;
