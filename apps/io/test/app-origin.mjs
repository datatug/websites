import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { resolveAppUrl } from '@datatug/site-kit/ask';

/**
 * The app's origin the BUILD used, read from the built home page (the Ask composer writes it as `data-app-url` in every build mode).
 * The build takes PUBLIC_DATATUG_APP_URL from the shell or from `.env`; `node --test` sees only the shell, so reading the variable here
 * would disagree with a build made the documented way (a `.env` file). Without a build the tests are skipped; the fallback keeps the import safe.
 */
export function builtAppOrigin(dist) {
  const home = join(dist, 'index.html');
  const fromPage = existsSync(home) ? readFileSync(home, 'utf8').match(/\sdata-app-url="([^"]*)"/)?.[1] : undefined;
  return resolveAppUrl(fromPage ?? process.env.PUBLIC_DATATUG_APP_URL);
}
