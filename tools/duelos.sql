-- Alquimik: ranking de duelos (temperatura en K). Pegar completo en Supabase → SQL Editor → Run.
create table if not exists public.duel_rating (
  device_id text primary key,
  code text unique not null,
  name text not null check (char_length(name) between 1 and 20),
  k integer not null default 300 check (k between 0 and 100000),
  w integer not null default 0,
  l integer not null default 0,
  t integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.duel_rating enable row level security;
revoke all on public.duel_rating from anon, authenticated;

create or replace function public.submit_duel(p_device text, p_code text, p_name text, p_k int, p_w int, p_l int, p_t int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if char_length(p_device) < 16 or char_length(p_code) <> 6 then raise exception 'bad id'; end if;
  insert into duel_rating(device_id, code, name, k, w, l, t, updated_at)
  values (p_device, upper(p_code), left(trim(p_name), 20), greatest(0, least(p_k, 100000)), greatest(0,p_w), greatest(0,p_l), greatest(0,p_t), now())
  on conflict (device_id) do update set
    name = excluded.name, k = excluded.k, w = excluded.w, l = excluded.l, t = excluded.t, updated_at = now();
end $$;

create or replace function public.duel_board(p_codes text[] default null, p_limit int default 50)
returns table(code text, name text, k int, w int, l int, t int)
language sql security definer set search_path = public stable as $$
  select code, name, k, w, l, t from duel_rating
  where p_codes is null or code = any(p_codes)
  order by k desc, w desc
  limit least(coalesce(p_limit, 50), 100);
$$;

grant execute on function public.submit_duel(text,text,text,int,int,int,int) to anon;
grant execute on function public.duel_board(text[],int) to anon;
