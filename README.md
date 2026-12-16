# Patidar Marble Industries — Online Showroom

A deployable Next.js + Supabase starter for a bilingual (English/Hindi) public catalogue and private owner/staff dashboard.

## Included
- Public homepage and product catalogue with search/category filters
- Product detail pages with price and WhatsApp enquiry
- Private dashboard (Supabase Auth)
- Role-based access: owner, manager, staff
- Product create/edit/delete and publish/unpublish
- Multiple product photo uploads to Supabase Storage
- English/Hindi language toggle (UI labels)
- SQL schema, Row Level Security policies and storage bucket setup

## Important
This is the application source code, not a live hosted website. To make it public you must:
1. Create a Supabase project.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Create a Supabase Storage bucket named `product-images` (public read).
4. Create an owner account in Supabase Authentication.
5. Add that user's ID to the `profiles` table with role `owner`.
6. Deploy to Vercel and add the environment variables.
7. Register/connect `patidarmarble.com` at your domain registrar and configure DNS to Vercel.

Do not put the Supabase service-role key in frontend environment variables.

## Local setup
```bash
npm install
cp .env.example .env.local
# Fill in the Supabase URL and anon key
npm run dev
```
Open http://localhost:3000

## Create the first owner
- Sign up at `/login` using the email you want as the owner.
- In Supabase SQL Editor run:
```sql
insert into public.profiles (id, full_name, role)
values ('YOUR_AUTH_USER_UUID', 'Owner', 'owner')
on conflict (id) do update set role = 'owner';
```
The owner UUID is available in Authentication > Users.

## Staff access
Owner can create staff accounts in Supabase Authentication > Users, then add a `profiles` row with role `manager` or `staff`. The dashboard checks the profile role.

## Customise
- Business name, phone and WhatsApp number: `src/lib/config.ts`
- Default currency: INR
- Catalogue prices are editable per product.
- UI translations: `src/lib/i18n.ts`

## Domain
`patidarmarble.com` is only a requested domain preference. Availability and ownership are not verified by this project.
