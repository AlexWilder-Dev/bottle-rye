# Sanity Studio (not yet set up)

These schema types describe the content model for a future
[Sanity](https://www.sanity.io) CMS: chef residencies, menus and events.

The website does **not** use Sanity today. All content lives in
[`lib/content.ts`](../lib/content.ts) and [`lib/site.ts`](../lib/site.ts), which
are typed to match these schemas closely, so switching later is mostly a matter
of fetching the same shapes at build time.

The Studio is kept in its own folder, with its own dependencies, so the
website's install stays small (Sanity adds ~500 MB of packages).

## Setting it up

```bash
cd studio
npm create sanity@latest -- --template clean --typescript --output-path .
```

Then register the types in the generated `sanity.config.ts`:

```ts
import { schemaTypes } from "./schemaTypes";
// ...
schema: { types: schemaTypes },
```
