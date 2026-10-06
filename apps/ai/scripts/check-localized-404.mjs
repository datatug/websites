/** Read the error response body; the shared smoke helper only reads successful bodies. */
export async function checkLocalized404(fetcher, base, { indexable = false } = {}) {
  const response = await fetcher(new URL('/ru/definitely-not-a-page/', base));
  if (response.status !== 404) throw new Error(`Russian missing page returned ${response.status}, want 404`);

  const body = await response.text();
  if (!/<html\b[^>]*\s+lang="ru"(?:\s|>)/.test(body)) throw new Error('Russian missing page has no <html lang="ru">');
  if (!body.includes('Такой страницы здесь нет.')) throw new Error('Russian missing page has no localized 404 text');

  const headers = response.headers;
  if (headers.get('x-content-type-options') !== 'nosniff') throw new Error('Russian missing page lacks nosniff');
  if (!headers.get('content-security-policy')?.includes("frame-ancestors 'none'")) throw new Error('Russian missing page lacks the frame policy');
  if (!headers.get('strict-transport-security')) throw new Error('Russian missing page lacks HSTS');
  const robots = headers.get('x-robots-tag');
  if (indexable ? robots?.includes('noindex') : robots !== 'noindex') throw new Error('Russian missing page has the wrong indexing policy');
}
