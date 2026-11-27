// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { redirectRules } from './redirects.mjs';
import { keepConsentScriptExternal } from '@datatug/site-kit/analytics/sites.mjs';
import { embeddedUnicodeTrie } from '@datatug/site-kit/scripts/embedded-unicode-trie.mjs';
import { tugqlLinks } from '@datatug/site-kit/scripts/tugql-links.mjs';

// Review-only pages under /directions/ exist only in PREVIEW_ROUTES=1 builds (a
// production build has none: src/pages/directions/[slug].astro returns no paths).
// They are noindex; Starlight adds @astrojs/sitemap itself and exposes no filter,
// so in a preview build strip those URLs from the generated sitemap files.
/** @type {import('astro').AstroIntegration} */
const hidePrivateRoutesFromSitemap = {
  name: 'hide-private-routes-from-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const file of (await readdir(dir)).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
        const url = new URL(file, dir);
        const xml = await readFile(url, 'utf8');
        await writeFile(url, xml.replace(/<url><loc>[^<]*(?:\/directions\/[^<]*|\/subscribe\/|\/pricing\/return\/)<\/loc>.*?<\/url>/g, ''));
      }
    },
  },
};

// Structural route redirects always ship; only the separate AI skills redirect waits on SKILLS_MOVED_TO_AI.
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
    tugqlLinks(),
    starlight({
      title: 'DataTug Docs',
      disable404Route: true,
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
        de: { label: 'Deutsch', lang: 'de' },
        fr: { label: 'Français', lang: 'fr' },
        it: { label: 'Italiano', lang: 'it' },
        pl: { label: 'Polski', lang: 'pl' },
        'pt-br': { label: 'Português (BR)', lang: 'pt-BR' },
        ru: { label: 'Русский', lang: 'ru' },
        tr: { label: 'Türkçe', lang: 'tr' },
        uk: { label: 'Українська', lang: 'uk' },
        ja: { label: '日本語', lang: 'ja' },
        'zh-cn': { label: '中文', lang: 'zh-CN' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
        ko: { label: '한국어', lang: 'ko' },
      },
      description:
        'Documentation for DataTug — safe, deterministic data tooling for AI agents and infrastructure workflows.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/datatug' },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          translations: { ru: 'Начало работы' },
          items: [
            { label: 'Install', translations: { ru: 'Установка' }, slug: 'docs/install' },
            { label: 'Quickstart', translations: { ru: 'Быстрый старт' }, slug: 'docs/quickstart' },
          ],
        },
        {
          label: 'Concepts',
          translations: { ru: 'Понятия' },
          items: [
            { label: 'Semantic Layer', translations: { ru: 'Семантический слой' }, slug: 'docs/concepts/semantic-layer' },
            { label: 'Related Data', translations: { ru: 'Связанные данные' }, slug: 'docs/concepts/related-data' },
            {
              label: 'Investigation Context',
              translations: { ru: 'Контекст расследования' },
              slug: 'docs/concepts/investigation-context',
            },
            { label: 'Knowledge Library', translations: { ru: 'Библиотека знаний' }, slug: 'docs/concepts/knowledge-library' },
          ],
        },
        {
          label: 'Integrations',
          translations: { ru: 'Интеграции' },
          items: [
            { label: 'MCP Server', translations: { ru: 'Сервер MCP' }, slug: 'docs/integrations/mcp' },
            {
              label: 'Skills Plugin (Claude Code)',
              translations: { ru: 'Плагин навыков (Claude Code)' },
              slug: 'docs/integrations/skills-claude-code',
            },
            {
              label: 'DeepSeek Harness',
              translations: { ru: 'DeepSeek Harness' },
              slug: 'docs/integrations/deepseek-harness',
            },
          ],
        },
        {
          label: 'More concepts',
          translations: { ru: 'Другие понятия' },
          items: [
            { label: 'Access policies', translations: { ru: 'Политики доступа' }, slug: 'docs/concepts/access-policies' },
            { label: 'HTTP Reference Sources', translations: { ru: 'Справочные HTTP-источники' }, slug: 'docs/concepts/http-sources' },
          ],
        },
        {
          label: 'Reference',
          translations: { ru: 'Справочник' },
          items: [
            { label: 'CLI', slug: 'docs/reference/cli' },
            { label: 'Agent API', translations: { ru: 'API агента' }, slug: 'docs/reference/agent-api' },
          ],
        },
      ],
      customCss: ['./src/styles/docs.css'],
      // the docs footer is Starlight's own, plus the "Powered by DALgo" credit the marketing footer carries; the skip link is followed by the analytics banner, early in the Tab order
      components: { Footer: './src/components/DocsFooter.astro', SkipLink: './src/components/DocsSkipLink.astro' },
      // Starlight serves content from src/content/docs/. We nest under
      // /docs/ so the plain Astro marketing pages own the rest of the site.
    }),
    edgeRedirects,
    hidePrivateRoutesFromSitemap,
  ],
  // The kit is consumed as source (no build step), so Vite must bundle it.
  vite: { plugins: [embeddedUnicodeTrie()], build: { assetsInlineLimit: keepConsentScriptExternal }, ssr: { noExternal: ['@datatug/site-kit'] } },
});
