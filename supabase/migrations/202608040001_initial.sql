create extension if not exists pgcrypto;

create type public.product_status as enum ('available','soldout','offer','inactive');
create type public.order_status as enum ('pending','payment_confirmed','preparing','shipped','delivered','cancelled');

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table public.categories (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  name text not null, description text, active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.products (
  id uuid primary key default gen_random_uuid(), category_id uuid references public.categories(id),
  slug text unique not null, name text not null, sku text unique not null,
  description text not null default '', price integer not null check(price>=0),
  compare_at_price integer check(compare_at_price is null or compare_at_price>=price),
  status public.product_status not null default 'available', featured boolean not null default false,
  active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.product_images (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, alt_text text not null default '', is_primary boolean not null default false, position integer not null default 0
);
create table public.product_variants (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  name text not null, value text not null, sku_suffix text, active boolean not null default true
);
create table public.inventory (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete cascade, stock integer not null default 0 check(stock>=0),
  unique(product_id,variant_id)
);
create table public.orders (
  id uuid primary key default gen_random_uuid(), order_number text unique not null,
  customer_name text not null, email text not null, phone text not null, rut text,
  region text not null, commune text not null, address text not null, address_number text not null,
  apartment text, delivery_notes text, shipping_method text not null, payment_method text not null,
  subtotal integer not null check(subtotal>=0), shipping_cost integer not null default 0 check(shipping_cost>=0),
  discount integer not null default 0 check(discount>=0), total integer not null check(total>=0),
  status public.order_status not null default 'pending', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null, product_name text not null, sku text not null,
  variant text, quantity integer not null check(quantity>0), unit_price integer not null check(unit_price>=0)
);
create table public.coupons (
  id uuid primary key default gen_random_uuid(), code text unique not null, kind text not null check(kind in ('percent','fixed','shipping')),
  value integer not null default 0 check(value>=0), minimum integer not null default 0, active boolean not null default true,
  starts_at timestamptz, ends_at timestamptz, max_uses integer, uses integer not null default 0
);
create table public.store_settings (
  key text primary key, value jsonb not null, updated_at timestamptz not null default now()
);

create index products_category_idx on public.products(category_id);
create index products_active_featured_idx on public.products(active,featured);
create index orders_created_idx on public.orders(created_at desc);

alter table public.admin_users enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.inventory enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.coupons enable row level security;
alter table public.store_settings enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.admin_users where user_id=auth.uid());
$$;
create policy "Public read categories" on public.categories for select using(active);
create policy "Public read products" on public.products for select using(active);
create policy "Public read images" on public.product_images for select using(true);
create policy "Public read variants" on public.product_variants for select using(active);
create policy "Public read inventory" on public.inventory for select using(true);
create policy "Admins manage categories" on public.categories for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage products" on public.products for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage images" on public.product_images for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage variants" on public.product_variants for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage inventory" on public.inventory for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage orders" on public.orders for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage order items" on public.order_items for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage coupons" on public.coupons for all using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage settings" on public.store_settings for all using(public.is_admin()) with check(public.is_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "Public product images" on storage.objects for select using(bucket_id='product-images');
create policy "Admins upload product images" on storage.objects for insert with check(bucket_id='product-images' and public.is_admin());
create policy "Admins update product images" on storage.objects for update using(bucket_id='product-images' and public.is_admin());
create policy "Admins delete product images" on storage.objects for delete using(bucket_id='product-images' and public.is_admin());
