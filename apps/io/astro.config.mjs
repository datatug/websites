// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { redirectRules } from './redirects.mjs';

// Review-only pages under /directions/ exist only in PREVIEW_ROUTES=1 builds (a
// production build has none: src/pages/directions/[slug].astro returns no paths).
// They are noindex; Starlight adds @astrojs/sitemap itself and exposes no filter,
// so in a preview build strip those URLs from the generated sitemap files.
const PREVIEWS = process.env.PREVIEW_ROUTES === '1';
/** @type {import('astro').AstroIntegration} */
const hideDirectionsFromSitemap = {
  name: 'hide-directions-from-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const file of (await readdir(dir)).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
        const url = new URL(file, dir);
        const xml = await readFile(url, 'utf8');
        await writeFile(url, xml.replace(/<url><loc>[^<]*\/directions\/[^<]*<\/loc>.*?<\/url>/g, ''));
      }
    },
  },
};

// The edge redirects (redirects.mjs): none while SKILLS_MOVED_TO_AI is false, so no _redirects file is written at all.
/** @type {import('astro').AstroIntegration} */
const edgeRedirects = {
  name: 'datatug-edge-redirects',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const rules = redirectRules();
      if (rules) await writeFile(new URL('./_redirects', dir), rules);
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://datatug.io',
  integrations: [
    starlight({
      title: 'DataTug Docs',
      description:
        'Documentation for DataTug — safe, deterministic data tooling for AI agents and infrastructure workflows.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/datatug' },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Install', slug: 'docs/install' },
            { label: 'Quickstart', slug: 'docs/quickstart' },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'Semantic Layer', slug: 'docs/concepts/semantic-layer' },
            { label: 'Related Data', slug: 'docs/concepts/related-data' },
            {
              label: 'Investigation Context',
              slug: 'docs/concepts/investigation-context',
            },
            { label: 'Knowledge Library', slug: 'docs/concepts/knowledge-library' },
          ],
        },
        {
          label: 'Integrations',
          items: [
            { label: 'MCP Server', slug: 'docs/integrations/mcp' },
            {
              label: 'Skills Plugin (Claude Code)',
              slug: 'docs/integrations/skills-claude-code',
            },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'Access policies', slug: 'docs/concepts/access-policies' },
            { label: 'HTTP Reference Sources', slug: 'docs/concepts/http-sources' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'CLI', slug: 'docs/reference/cli' },
            { label: 'Agent API', slug: 'docs/reference/agent-api' },
          ],
        },
      ],
      customCss: ['./src/styles/docs.css'],
      // the docs footer is Starlight's own, plus the "Powered by DALgo" credit the marketing footer carries
      components: { Footer: './src/components/DocsFooter.astro' },
      // Starlight serves content from src/content/docs/. We nest under
      // /docs/ so the plain Astro marketing pages own the rest of the site.
    }),
    edgeRedirects,
    ...(PREVIEWS ? [hideDirectionsFromSitemap] : []),
  ],
  // The kit is consumed as source (no build step), so Vite must bundle it.
  vite: { ssr: { noExternal: ['@datatug/site-kit'] } },
});
