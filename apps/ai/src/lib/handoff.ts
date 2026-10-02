/**
 * The hand-off from datatug.ai into the demo on DataTug.app. One implementation,
 * used by the server-rendered default link and by the client composer.
 *
 *   ${appUrl}/demo?scenario=<id>&q=<encoded question>
 *
 * No account is needed; the app starts an anonymous investigation from this.
 */
export function buildDemoUrl(appUrl: string, scenario: string, question: string): string {
  const base = appUrl.replace(/\/+$/, '');
  return `${base}/demo?scenario=${encodeURIComponent(scenario)}&q=${encodeURIComponent(question.trim())}`;
}

/** PUBLIC_DATATUG_APP_URL with the production default; local dev uses http://localhost:4200. */
export function resolveAppUrl(env: string | undefined): string {
  return (env && env.trim() ? env.trim() : 'https://datatug.app').replace(/\/+$/, '');
}
