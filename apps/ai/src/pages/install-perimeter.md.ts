/** `/install-perimeter.md`: the Perimeter agent guide, raw Markdown, on the same foundation as /install-skills.md (src/install/guides.ts). */
import type { APIRoute } from 'astro';
import { installPerimeterMd } from '../install/guides';

export const GET: APIRoute = () => new Response(installPerimeterMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
