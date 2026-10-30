/**
 * The public GitHub-backed project route is the one confirmed by the anonymous
 * Northwind board baseline. The showcase board uses the same short project route (default branch, no ref).
 */
export const SHOWCASE_BOARD_PATH = '/project/github.com/datatug/datatug-demo-project/demo-project-1/-/board/showcase';

export function showcaseBoardUrl(appOrigin, mode = 'full') {
  if (mode !== 'full' && mode !== 'tutorial') throw new Error(`Unknown showcase mode: ${mode}`);
  const url = new URL(SHOWCASE_BOARD_PATH, appOrigin);
  if (mode === 'tutorial') url.searchParams.set('mode', 'tutorial');
  return url.toString();
}
