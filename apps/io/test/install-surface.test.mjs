import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8');

test('homepage and install page expose the canonical agent and installer paths', () => {
  // The home page markup lives in its own component.
  assert.match(read('src', 'pages', 'index.astro'), /<PlatformHome \/>/);
  const home = read('src', 'components', 'home', 'PlatformHome.astro');
  const component = read('src', 'components', 'CliInstall.astro');
  const installPage = read('src', 'components', 'pages', 'InstallPage.astro');

  assert.match(home, /local\('install'\)/);
  assert.match(installPage, /<CliInstall locale=\{locale\} \/>/);
  assert.match(component, /\/\$\{locale\}\/agent-instructions\/install\//);
  assert.match(component, /https:\/\/datatug\.io\/(?:en|ru)\/agent-instructions\/install\//);
  assert.match(component, /https:\/\/datatug\.app\/install\/get-cli/);
  assert.match(component, /https:\/\/datatug\.app\/install\/get-cli\.ps1/);
  assert.doesNotMatch(component, /\bgo install\b/);
});

test('AI instructions make method choice part of authorization', () => {
  const instructions = read('src', 'components', 'pages', 'AgentInstallPage.astro');
  assert.match(instructions, /Ask the user to authorize/);
  assert.match(instructions, /install, update, or reinstall/);
  assert.match(instructions, /Homebrew.*macOS or Linux/);
  assert.match(instructions, /Direct official installer/);
  assert.match(instructions, /Skills only/);
  assert.match(instructions, /This does not install the CLI/);
  assert.match(instructions, /Abort/);
  assert.match(instructions, /Do not require or install Go/);
  assert.match(instructions, /datatug --version/);
  assert.match(instructions, /datatug --help/);
});

test('discovery surfaces expose the install and agent guidance URLs', () => {
  const llms = read('public', 'llms.txt');
  const robots = read('public', 'robots.txt');
  const sitemap = read('public', 'sitemap.xml');

  assert.match(llms, /agent-instructions\/install/);
  assert.match(llms, /https:\/\/datatug\.app\/install\/get-cli\n/);
  assert.match(llms, /https:\/\/datatug\.app\/install\/get-cli\.ps1\n/);
  assert.doesNotMatch(llms, /datatug\.io\/install\/get-cli/);
  assert.match(robots, /sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/en\/install\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/en\/agent-instructions\/install\/<\/loc>/);
});
