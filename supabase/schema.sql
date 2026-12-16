create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'staff' check (role in ('owner','manager','staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null,
  size text,
  finish text,
  description text,
  price numeric(12,2),
  price_unit text default 'per sq. ft.',
  images text[] not null default '{}',
  is_published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.displays (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text,
  images text[] not null default '{}',
  is_published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create or replace function public.current_role()
returns text language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.displays enable row level security;

create policy "profiles self or owner read" on public.profiles for select
using (id = auth.uid() or public.current_role() = 'owner');
create policy "owner manages profiles" on public.profiles for all
using (public.current_role() = 'owner') with check (public.current_role() = 'owner');

create policy "public reads published products" on public.products for select
using (is_published = true or auth.uid() is not null);
create policy "staff creates products" on public.products for insert
with check (auth.uid() is not null and public.current_role() in ('owner','manager','staff'));
create policy "staff updates products" on public.products for update
using (auth.uid() is not null and public.current_role() in ('owner','manager','staff'))
with check (auth.uid() is not null and public.current_role() in ('owner','manager','staff'));
create policy "owner deletes products" on public.products for delete
using (public.current_role() = 'owner');

create policy "public reads published displays" on public.displays for select
using (is_published = true or auth.uid() is not null);
create policy "staff manages displays" on public.displays for all
using (auth.uid() is not null and public.current_role() in ('owner','manager','staff'))
with check (auth.uid() is not null and public.current_role() in ('owner','manager','staff'));

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('product-images','product-images',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "public view product images" on storage.objects for select
using (bucket_id = 'product-images');
create policy "authenticated upload images" on storage.objects for insert
with check (bucket_id = 'product-images' and auth.uid() is not null);
create policy "authenticated update images" on storage.objects for update
using (bucket_id = 'product-images' and auth.uid() is not null);
create policy "authenticated delete images" on storage.objects for delete
using (bucket_id = 'product-images' and public.current_role() = 'owner');
