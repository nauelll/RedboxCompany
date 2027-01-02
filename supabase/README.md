# REDBOX Store — Supabase setup

The first migration creates the catalog foundation and admin role checks.

## Apply the migration

1. Create a Supabase project for REDBOX.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run the contents of `migrations/20270102000100_store_catalog.sql`.
4. In **Authentication → Users**, create the first owner/admin account using an email controlled by the store owner.
5. Promote that account once from the SQL Editor, replacing the UUID with the user's actual Auth UID:

```sql
update public.profiles
set role = 'admin', updated_at = now()
where id = 'REPLACE_WITH_AUTH_USER_UUID';
```

Do not expose the Supabase service-role key in browser code, Vite environment variables prefixed with `VITE_`, or Git. Only the public anon/publishable key belongs in the browser; database access is restricted by RLS.

## Tables in this migration

- `profiles`: customer/admin profile and role.
- `categories`: store categories.
- `products`: product master data, price, status and shipping weight.
- `product_variants`: size/color/SKU and stock per variant.
- `product_images`: product image metadata; files will live in Supabase Storage.

## Important

This is only the catalog foundation. It does not yet implement cart, checkout, orders, payment confirmation, courier booking, or Shopee stock synchronization. Those workflows need server-side validation and provider integrations before accepting real payments.
