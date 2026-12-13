# Detalka account deletion pages

Static public pages for the Detalka Android app, including account deletion and the privacy policy.

- `index.html` — email based deletion flow. It requests a one-time Supabase Auth link for an existing account and submits the confirmed bearer session to the protected deletion Edge Function.
- `privacy.html` — localized Ukrainian, Russian, and English privacy policy.
- `config.js` — public Supabase URL, publishable key, and Edge Function URL; never put service-role keys or secrets here.
- `delete-account.mjs` — isolated Auth link and bearer confirmation requests.

Run the static checks with `node --test`. The browser flow requires the public Supabase settings in `config.js`, an existing deployed deletion function, and the site URL in the Supabase Auth redirect allowlist. This repository change does not modify those external settings.
