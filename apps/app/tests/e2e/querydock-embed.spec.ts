import { test, expect } from '@playwright/test';

const ARTICLE = '/en/learn/sql/window-functions/';
const STUB = '<!doctype html><title>QueryDock stub</title><h1>QueryDock embed stub</h1>';

test('QueryDock embed: nothing loads from querydock.run until "Try it here", then the iframe is inserted and allowed', async ({ page, request }) => {
  const querydock: string[] = [];
  await page.context().route('https://querydock.run/**', (route) => {
    querydock.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: STUB });
  });
  const violations: string[] = [];
  await page.exposeFunction('reportCspViolation', (directive: string) => violations.push(directive));
  await page.addInitScript(() =>
    document.addEventListener('securitypolicyviolation', (event) =>
      (window as unknown as { reportCspViolation(d: string): void }).reportCspViolation(event.effectiveDirective + ' ' + event.blockedURI),
    ),
  );
  await page.goto(ARTICLE);
  const embed = page.locator('[data-querydock-embed="ties"]');
  await expect(embed).toBeVisible();
  await expect(page.locator('iframe[src*="querydock.run"]')).toHaveCount(0);
  // The example's own actions are unchanged and stay visible.
  const actions = page.locator('[data-example="ties"] .sql-code-actions').first();
  await expect(actions.getByRole('link', { name: /Run in QueryDock/ })).toBeVisible();
  await expect(actions.getByRole('link', { name: /Run in DataTug/ })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(querydock).toEqual([]);

  const link = embed.getByRole('link', { name: 'Try it here' });
  await expect(link).toHaveAttribute('href', /^https:\/\/querydock\.run\/sql\/#engine=sqlite&title=Ranking\+with\+ties&query=/);
  await link.click();
  const iframe = embed.locator('iframe');
  await expect(iframe).toHaveCount(1);
  await expect(iframe).toHaveAttribute('src', /^https:\/\/querydock\.run\/sql\/embed#engine=sqlite&title=Ranking\+with\+ties&query=WITH\+sales/);
  await expect(iframe).toHaveAttribute('title', 'QueryDock: Ranking with ties');
  await expect(iframe).toHaveAttribute('referrerpolicy', 'no-referrer');
  await expect(page.frameLocator('[data-querydock-embed="ties"] iframe').getByRole('heading', { name: 'QueryDock embed stub' })).toBeVisible();
  expect(querydock).toEqual(['https://querydock.run/sql/embed']);
  expect(violations).toEqual([]);
  await expect(actions.getByRole('link', { name: /Run in QueryDock/ })).toBeVisible();
  await expect(actions.getByRole('link', { name: /Run in DataTug/ })).toBeVisible();

  // Served with the edge headers (wrangler dev), only this article may frame QueryDock.
  const policy = (await request.get(ARTICLE)).headers()['content-security-policy'];
  test.skip(!policy, 'served without the edge headers file');
  const frameSrc = (csp: string) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith('frame-src '))?.split(' ').slice(1) ?? [];
  const other = (await request.get('/en/learn/sql/joins-vs-subqueries/')).headers()['content-security-policy'];
  // the article's policy is the site-wide one plus QueryDock, nothing else
  expect(frameSrc(policy).toSorted()).toEqual([...frameSrc(other), 'https://querydock.run'].toSorted());
  expect(frameSrc(other)).toContain('https://www.youtube-nocookie.com');
  expect(other).not.toContain('querydock');
});
