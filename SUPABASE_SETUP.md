# Supabase setup

1. Create a Supabase project.
2. Run `supabase-schema.sql` in the Supabase SQL Editor.
3. Copy the project URL and anon key into `supabase-config.js`.
4. Add the Supabase browser client before `supabase-integration.js` on pages that submit forms:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="../supabase-config.js"></script>
<script src="../supabase-integration.js"></script>
```

The current integration falls back to `localStorage` when the URL/key are empty, so the prototype remains usable while configuration is incomplete. Do not place a `service_role` key in browser code.
