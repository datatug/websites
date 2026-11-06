/** `/install-skills.md`: the agent install guide, raw Markdown (src/install/guides.ts). dist/_headers sets its Content-Type. */
import type { APIRoute } from 'astro';
import { installSkillsMd } from '../install/guides';

export const GET: APIRoute = () => new Response(installSkillsMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
