// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
      // Starlight serves content from src/content/docs/. We nest under
      // /docs/ so the plain Astro marketing pages own the rest of the site.
    }),
  ],
});
