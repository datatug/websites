/**
 * Build-time repository facts for proof-of-life chips and the star count.
 * GitHub API with a short timeout and a graceful null on any failure (offline
 * builds, rate limits): callers render without the number rather than with a
 * made-up one. Set GITHUB_TOKEN in CI so the build is not rate limited. There is
 * deliberately no visitor-side refresh: an anonymous API call from every page
 * view is rate limited within minutes and only logs errors.
 */
export interface RepoFacts {
  stars: number | null;
  version: string | null;
  license: string | null;
}

/** A star count under this is not shown as a number: it would undersell more than it informs. */
export const MIN_STARS_SHOWN = 10;

async function get(path: string, timeoutMs: number): Promise<any | null> {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    const res = await fetch(`https://api.github.com/${path}`, {
      headers: { Accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
      signal: ctl.signal,
    });
    clearTimeout(t);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function getRepoFacts(repo: string, timeoutMs = 4000): Promise<RepoFacts> {
  const [r, rel] = await Promise.all([get(`repos/${repo}`, timeoutMs), get(`repos/${repo}/releases/latest`, timeoutMs)]);
  return {
    stars: typeof r?.stargazers_count === 'number' ? r.stargazers_count : null,
    version: typeof rel?.tag_name === 'string' ? rel.tag_name : null,
    license: r?.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : null,
  };
}

export const formatStars = (n: number): string => (n < 1000 ? String(n) : `${n >= 10000 ? Math.round(n / 1000) : (n / 1000).toFixed(1).replace(/\.0$/, '')}k`);
