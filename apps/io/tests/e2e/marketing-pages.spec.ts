import { expect, test } from '@playwright/test';

const STRUCTURAL_ROUTES = [
  ['/apps/', '/'],
  ['/apps', '/'],
  ['/integrations/', '/'],
  ['/integrations', '/'],
  ['/knowledge-base/', 'https://datatug.app/en/knowledge-graph/'],
  ['/knowledge-base', 'https://datatug.app/en/knowledge-graph/'],
  ['/platform/', '/'],
  ['/platform', '/'],
] as const;

const TEMPORARY_ROUTES = [
  ['/compare/', 'https://datatug.app/en/compare/'],
  ['/compare', 'https://datatug.app/en/compare/'],
  ['/ways-to-use/', 'https://datatug.app/en/ways-to-use/'],
  ['/ways-to-use', 'https://datatug.app/en/ways-to-use/'],
  ['/knowledge-graph/', 'https://datatug.app/en/knowledge-graph/'],
  ['/knowledge-graph', 'https://datatug.app/en/knowledge-graph/'],
  ['/terms/', 'https://datatug.app/en/terms/'],
  ['/terms', 'https://datatug.app/en/terms/'],
  ['/privacy/', 'https://datatug.app/en/privacy/'],
  ['/privacy', 'https://datatug.app/en/privacy/'],
  ['/apps/web/', 'https://datatug.app/'],
  ['/apps/web', 'https://datatug.app/'],
  ['/apps/ios/', 'https://datatug.app/'],
  ['/apps/ios', 'https://datatug.app/'],
  ['/apps/android/', 'https://datatug.app/'],
  ['/apps/android', 'https://datatug.app/'],
] as const;
const LOCALE_COMPATIBILITY_ROUTES = [
  ['/ai/', '/en/ai/'], ['/ai/skills/', '/en/ai/skills/'], ['/apps/cli/', '/en/apps/cli/'],
  ['/blog/', '/en/blog/'], ['/built-with/', '/en/built-with/'], ['/install/', '/en/install/'],
  ['/agent-instructions/install/', '/en/agent-instructions/install/'], ['/docs/', '/en/docs/'],
] as const;

test('retired and legacy routes return single-hop permanent (301) redirects through Workers Assets', async ({ request }) => {
  for (const [from, to] of STRUCTURAL_ROUTES) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
  const legacyCli = await request.get('/apps/cli/', { maxRedirects: 0 });
  expect(legacyCli.status()).toBe(301);
  expect(legacyCli.headers().location).toBe('/en/apps/cli/');
  expect((await request.get('/en/apps/cli/')).status()).toBe(200);
  expect((await request.get('/ru/apps/cli/')).status()).toBe(200);
});

test('moved marketing/legal pages and retired apps return permanent (301) redirects to datatug.app', async ({ request }) => {
  for (const [from, to] of TEMPORARY_ROUTES) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
});

test('legacy unprefixed marketing and documentation paths redirect to their English locale', async ({ request }) => {
  for (const [from, to] of LOCALE_COMPATIBILITY_ROUTES) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
});

test('header navigates the platform and keeps moved product links direct in desktop and compact menus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  for (const [name, href] of [['Interfaces', '/#interfaces'], ['Open formats', '/#open-formats'], ['Incidentius', '/#built-on'], ['Ecosystem', '/#ecosystem']]) {
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
    await expect(page.locator(href.slice(1))).toHaveCount(1);
  }
  await expect(nav.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/en/docs/');
  await expect(nav.getByRole('link', { name: 'GitHub ↗' })).toHaveAttribute('href', 'https://github.com/datatug/');

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const menuButton = page.locator('.mobile-nav summary');
  await expect(menuButton).toBeVisible();
  await menuButton.click();
  const mobile = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(mobile.getByRole('link', { name: 'Ways to use' })).toHaveAttribute('href', 'https://datatug.app/en/ways-to-use/');
  await expect(mobile.getByRole('link', { name: 'Knowledge graph' })).toHaveAttribute('href', 'https://datatug.app/en/knowledge-graph/');
  await expect(mobile.getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
  await expect(mobile.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', 'https://datatug.app/login');
  await expect(mobile.getByRole('link', { name: 'Open app' })).toHaveAttribute('href', 'https://datatug.app/home');
});

test('footer links for moved pages point directly to datatug.app with no redirect hop', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('.site-footer');
  await expect(footer.getByRole('link', { name: 'Ways to use' })).toHaveAttribute('href', 'https://datatug.app/en/ways-to-use/');
  await expect(footer.getByRole('link', { name: 'Knowledge graph' })).toHaveAttribute('href', 'https://datatug.app/en/knowledge-graph/');
  await expect(footer.getByRole('link', { name: 'Compare' })).toHaveAttribute('href', 'https://datatug.app/en/compare/');
  await expect(footer.getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
  await expect(footer.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', 'https://datatug.app/en/privacy/');
  await expect(footer.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', 'https://datatug.app/en/terms/');
});
