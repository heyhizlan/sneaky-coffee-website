begin;
create table public.brew_settings (
  id int primary key default 1 check (id = 1),
  small_sen integer check (small_sen between 100 and 100000),
  large_sen integer check (large_sen between 100 and 100000),
  available_g integer not null default 0 check (available_g >= 0),
  shipping_sen integer not null default 0 check (shipping_sen between 0 and 100000),
  taking_orders boolean not null default false
);
insert into public.brew_settings(id) values(1);
create table public.brew_profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null check(length(name) between 1 and 90),
  address text not null default '' check(length(address)<=450)
);
create table public.brew_orders (
  id uuid primary key default gen_random_uuid(),
  buyer uuid references auth.users on delete set null,
  created_at timestamptz default now() not null,
  email text not null,
  recipient text not null,
  address text not null,
  small_qty integer not null,
  large_qty integer not null,
  total_sen integer not null,
  status text not null default 'Requested' check(status in ('Requested','Confirmed','Packed','Shipped','Delivered','Cancelled')),
  tracking text default ''
);
alter table public.brew_settings enable row level security;
alter table public.brew_profiles enable row level security;
alter table public.brew_orders enable row level security;
revoke all on public.brew_settings, public.brew_profiles, public.brew_orders from anon, authenticated;
grant select on public.brew_settings to anon,authenticated;
grant update on public.brew_settings to authenticated;
grant select, insert, update on public.brew_profiles to authenticated;
grant select on public.brew_orders to authenticated;
create policy public_catalog on public.brew_settings for select using(true);
create policy manage_catalog on public.brew_settings for update to authenticated
  using ((auth.jwt()->'app_metadata'->>'brew_admin') = 'true');
create policy own_profile on public.brew_profiles for all to authenticated
  using (id=(select auth.uid())) with check(id=(select auth.uid()));
create policy read_orders on public.brew_orders for select to authenticated
  using (buyer=(select auth.uid()) or (auth.jwt()->'app_metadata'->>'brew_admin') = 'true');

create function public.brew_request(small_count int,large_count int,customer text,destination text,expected_sen int,request_id uuid)
returns uuid language plpgsql security definer set search_path='' as $$
declare
  catalog public.brew_settings%rowtype;
  grams int;
  total int;
  uid uuid := auth.uid();
begin
  if uid is null or small_count is null or large_count is null or
    small_count not between 0 and 20 or large_count not between 0 and 20 or small_count+large_count<1
    or length(trim(coalesce(customer,''))) not between 1 and 90
    or length(trim(coalesce(destination,''))) not between 10 and 450 then
    raise exception 'Check the quantities and delivery details.';
  end if;
  select * into strict catalog from public.brew_settings where id=1 for update;
  if exists(select 1 from public.brew_orders where id=request_id and buyer=uid) then return request_id; end if;
  if not catalog.taking_orders or catalog.small_sen is null or catalog.large_sen is null then raise exception 'Orders are closed.'; end if;
  if exists(select 1 from public.brew_orders where buyer=uid and status='Requested') then raise exception 'Please wait for your previous request to be confirmed.'; end if;
  grams := small_count*150+large_count*250;
  total := catalog.small_sen*small_count+catalog.large_sen*large_count+catalog.shipping_sen;
  if total is distinct from expected_sen or grams>catalog.available_g then raise exception 'Price or stock changed. Refresh the shop and check your bag.';end if;
  insert into public.brew_orders(id,buyer,email,recipient,address,small_qty,large_qty,total_sen)
  values(request_id,uid,auth.jwt()->>'email',customer,destination,small_count,large_count,total);
  update public.brew_settings set available_g=available_g-grams where id=1;
  return request_id;
end; $$;
create function public.brew_fulfil(order_id uuid,new_status text,tracking_number text)
returns void language plpgsql security definer set search_path='' as $$
declare row_data public.brew_orders%rowtype;
begin
 if (auth.jwt()->'app_metadata'->>'brew_admin') is distinct from 'true' then raise exception 'Forbidden'; end if;
 select * into strict row_data from public.brew_orders where id=order_id for update;
 if row_data.status='Cancelled' then raise exception 'Already cancelled'; end if;
 if new_status='Cancelled' then
   update public.brew_settings set available_g=available_g+row_data.small_qty*150+row_data.large_qty*250 where id=1;
 end if;
 update public.brew_orders set status=new_status,tracking=left(tracking_number,120) where id=order_id;
end; $$;
revoke all on function public.brew_request(int,int,text,text,int,uuid),public.brew_fulfil(uuid,text,text) from public,anon;
grant execute on function public.brew_request(int,int,text,text,int,uuid),public.brew_fulfil(uuid,text,text) to authenticated;
commit;
