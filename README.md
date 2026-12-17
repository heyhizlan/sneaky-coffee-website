# Sneaky Beans

Static storefront for Vercel with Supabase Auth, Postgres and row-level security. Run npm install, npm test, npm run build and npm start. The server listens at http://127.0.0.1:4141. Publish only public/ after the build. The included project URL and publishable key are client configuration. Never include service credentials in this repository.

## Store setup

The SQL in supabase/migrations was applied to the Sneaky project via its SQL Editor. For a fresh project apply it once, set the project URL and publishable key in public/main.mjs, update the CSP in vercel.json and set the production Site URL under Authentication > URL Configuration.

Customer email sign-in is in demo mode. The on-screen demo code creates a tab-only preview, with no authenticated privileges. Configure a custom SMTP sender, use the template in supabase/otp.html for both Confirm sign up and Magic link or OTP, verify 8 digit OTP length, and set demoMode to false in public/main.mjs to enable live codes. Test verification before enabling orders. In Supabase Auth, verify the exact owner UUID and confirmed email. From a trusted SQL Editor session grant only that UUID shop access, replacing the indicated placeholder first.

    update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"brew_admin":true}'::jsonb
    where id = 'REPLACE_WITH_CONFIRMED_OWNER_UUID'::uuid and email_confirmed_at is not null;

Sign out and back in at /admin. Public registration does not grant admin rights. Stock & pricing manages both bag prices, flat shipping and shared inventory in grams. Order requests are disabled initially. Confirm the product details, privacy and fulfilment terms, provider plan, and transactional email delivery before accepting business orders. Requests require sign-in, reserve stock and must be reviewed and confirmed manually. Cancellation restores stock. No card, wallet, third-party payment processing or automated order emails are configured.

## Branding

Replace the header text when the SVG is ready. Configure official brand URLs in the socials object in public/main.mjs. Payment marks indicate planned methods only. Image assets are concept mockups. The Adobe kit uses anisette-petite in weight 700 and loads alongside locally bundled fallback fonts. Confirm brand font licensing and the website domain in Adobe Fonts.

## Registration

Choose My account, then Create account. In demo mode the details stay in session storage. In live mode new customers complete email OTP before the client calls Supabase Auth updateUser. Check auth.users.raw_user_meta_data for phone_country (MY, SG, ID), phone_code, phone_e164 and heard_about_us. No new database columns are required. Phone numbers are self-reported and are not login credentials. User metadata is editable and must never authorise management access. Existing customers missing contact details complete them after login. Delivery details remain in brew_profiles.
