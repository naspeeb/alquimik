-- Cuentas admin de Alquimik (vidas sin límite).
-- Se puede correr varias veces. Escribe los correos de Google de las cuentas admin
-- en la última parte, uno por línea, y dale Run.

create table if not exists public.alq_admin (
  email text primary key
);
alter table public.alq_admin enable row level security;
revoke all on public.alq_admin from anon, authenticated;

create or replace function public.alq_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.alq_admin
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke execute on function public.alq_is_admin() from public, anon;
grant execute on function public.alq_is_admin() to authenticated;

-- Cambia el correo de ejemplo por el tuyo. Para sumar otra cuenta, agrega otra línea igual.
insert into public.alq_admin (email) values
  ('tu_correo@gmail.com')
on conflict do nothing;

-- Para quitar una cuenta admin:
-- delete from public.alq_admin where email = 'correo@gmail.com';
