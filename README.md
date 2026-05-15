# datatug-io

DataTug.io website and marketing specs.

## Spec

- `spec/ideas/` — Idea artifacts (SpecScore-managed).
- `spec/features/` — Feature tree. The `website` parent has one subfeature per root-level page.
- `specscore.yaml` — project root config.

Lint with `specscore spec lint`.

## Site

Astro 6 + Starlight 0.39 (Starlight serves `/docs/*`, plain Astro pages own the rest).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to dist/
```

## TODO — Tailwind / Vite

Tailwind v4 was removed because `@tailwindcss/vite@4.x` is currently incompatible with Astro 6's Rolldown-Vite (build fails with `Missing field "tsconfigPaths" on BindingViteResolvePluginConfig.resolveOptions` from `oxcResolvePlugin`). The site uses plain CSS in `src/styles/global.css` for now.

When the upstream issue is fixed (or we move to a workaround), reinstate Tailwind:

- `npm i -D @tailwindcss/vite tailwindcss`
- Re-add the `tailwindcss()` Vite plugin in `astro.config.mjs`.
- `@import 'tailwindcss';` at the top of `src/styles/global.css`.
- Replace the bespoke utility classes with Tailwind utilities.

Tracking links to add when filed:

- Astro Rolldown-Vite + `@tailwindcss/vite` compatibility issue
- Tailwind CSS v4 issue tracker
