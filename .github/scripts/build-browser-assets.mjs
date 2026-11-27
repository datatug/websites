import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const { SITE: site, CONFIGS, RUNNER_TEMP: temp } = process.env;
const configs = JSON.parse(CONFIGS);
const staging = mkdtempSync(join(temp, 'browser-dist-'));
try {
  for (const config of configs) {
    console.log(`Building ${site}: ${config.name}`);
    const env = {
      ...process.env,
      PUBLIC_DEMO_LIVE: config.live,
      PUBLIC_DEMO_PROJECT_LIVE: config.project,
      PUBLIC_SITE_INDEXABLE: config.indexable ?? '',
      PREVIEW_ROUTES: config.preview ?? '',
      PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: config.armed ?? '',
      PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED: config.businessArmed ?? '',
    };
    // The landing tests also read the datatug.io build made with these flags.
    for (const app of site === 'app' ? ['app', 'io'] : [site]) {
      execFileSync('pnpm', ['--dir', `apps/${app}`, 'build'], { env, stdio: 'inherit' });
      const output = join(staging, config.id, 'apps', app);
      mkdirSync(output, { recursive: true });
      renameSync(`apps/${app}/dist`, join(output, 'dist'));
    }
  }
  execFileSync('tar', ['-czf', join(temp, 'browser-dist.tar.gz'), '-C', staging, ...configs.map(({ id }) => id)], { stdio: 'inherit' });
} finally {
  rmSync(staging, { recursive: true, force: true });
}
