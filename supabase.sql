begin;
create table public.pokeatlas (
 owner uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null check (revision > 0),
 albums jsonb not null check (jsonb_typeof(albums)='array' and jsonb_array_length(albums)=2)
);
alter table public.pokeatlas enable row level security;
revoke all on public.pokeatlas from anon, public, authenticated;
grant select,insert,update on public.pokeatlas to authenticated;
create policy family_album on public.pokeatlas for all to authenticated
using ((select auth.uid())=owner) with check ((select auth.uid())=owner);
commit;
