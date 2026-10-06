/** Permanent route migrations for legacy marketing pages. Static sources are removed so Workers Assets can apply these first. */
export const SKILLS_MOVED_TO_AI = false;
export const SKILLS_NEW_URL = 'https://datatug.ai/skills/';
export const STRUCTURAL_REDIRECTS = [
  ['/apps', '/ways-to-use/'], ['/apps/', '/ways-to-use/'],
  ['/integrations', '/ways-to-use/#integrations'], ['/integrations/', '/ways-to-use/#integrations'],
  ['/knowledge-base', '/knowledge-graph/'], ['/knowledge-base/', '/knowledge-graph/'],
  ['/platform', '/'], ['/platform/', '/'],
];
export function redirectRules(skillsMoved = SKILLS_MOVED_TO_AI) {
  const rules = STRUCTURAL_REDIRECTS.map(([from, to]) => `${from} ${to} 301`);
  if (skillsMoved) rules.push(`/ai/skills ${SKILLS_NEW_URL} 301`, `/ai/skills/ ${SKILLS_NEW_URL} 301`);
  return rules.length ? rules.join('\n') + '\n' : null;
}
