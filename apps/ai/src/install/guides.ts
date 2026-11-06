/**
 * The two agent install guides, `/install-skills.md` and `/install-perimeter.md` (see src/data/install.ts), as Markdown.
 *
 * ONE foundation (`foundation()`): rules, finding out where the agent runs, the CLI, the skills for each agent, the check.
 * The Perimeter guide is the same foundation with Perimeter's intent before it and Perimeter's steps after it, so the two
 * guides cannot give different install steps.
 *
 * Every command here is a real one, copied from its source, never invented:
 *   - the CLI installers and Homebrew cask: datatug.io's official agent instructions (apps/io/src/components/pages/AgentInstallPage.astro)
 *     and install docs (apps/io/src/content/docs/en/docs/install.md);
 *   - the plugin commands: PLUGIN in src/data/structure.ts (sneat-co/ai-marketplace lists `datatug` -> datatug/ai-plugin, checked
 *     2026-11-06) and datatug/ai-plugin@58e2188 README (Codex, Gemini CLI, Copilot CLI, Cursor, DeepSeek Harness);
 *   - `datatug query run` and its policy flags: `datatug query run --help` (0.127.0) and the access-policies docs page;
 * What Perimeter does today is datatug/backstage docs/perimeter/capability-status.md (2026-11-03): only read-only defaults, the
 * exact-table read allowlist and local CLI policy files (rows, field allow-lists; honest-client) are reachable by users. Agent
 * access requests, writes, reveal-on-approval and the audit reader are proposed, so the guide offers none of them.
 * Statuses come from the shared registry (`@datatug/site-kit/features`), the same one the pages' pills read.
 */
import { FEATURES, statusOf, type FeatureId } from '@datatug/site-kit/features';
import { PLUGIN } from '../data/structure';
import { installUrl, PERIMETER_ROUTE, SITE_ORIGIN } from '../data/install';

const STATUS_WORDS = { available: 'available today', preview: 'preview', 'in-development': 'in development', planned: 'planned, not available yet', exploring: 'being explored' } as const;
/** The registry's status in words. The guides never depend on the live web demo, so they read the fallback status. */
const status = (id: FeatureId) => STATUS_WORDS[statusOf(id, false)];

const UNIX_INSTALL = `(p=$(mktemp) && trap 'rm -f "$p"' EXIT && curl -fsSL https://datatug.app/get-cli -o "$p" && sh "$p")`;
const WINDOWS_INSTALL = `$p=Join-Path $env:TEMP ("datatug-"+[guid]::NewGuid()+".ps1"); try { irm https://datatug.app/get-cli.ps1 -OutFile $p -EA Stop; & $p } finally { Remove-Item $p -EA SilentlyContinue }`;

const fence = (code: string, lang = '') => `\`\`\`${lang}\n${code}\n\`\`\``;

/** The shared foundation: numbered from `first`, so each guide can put its own step before it. */
function foundation(first: number): string {
  const n = (i: number) => first + i;
  return `## Rules for you, the agent

- **Ask before every change.** Before you install anything, edit a file, change a setting or run a downloaded script, show the person the exact command or change and wait for a clear yes. One yes covers one step.
- **Never overwrite configuration silently.** If a file you would change already exists (a shell startup file, an MCP or agent config), show what you would add and let the person decide.
- **Do not ask for database passwords, connection strings or API keys.** Nothing in this guide needs them. If a later step needs a database, the person adds it to DataTug themselves.
- **Run only the commands in this guide**, copied as written. Do not invent flags. If a command fails or does not exist on this machine, stop, say so and ask how to continue.
- **Do not use \`sudo\`, do not install Go, and do not build DataTug from source.**
- **Report only what you verified.** A download, a copied command or a printed message is not a successful install; a passing check is.
- Talk to the person in their language. This guide is in English so that every agent can read it.

## ${n(0)}. Find out where you are

1. Which agent or harness you are running in: Claude Code, Codex, Gemini CLI, GitHub Copilot CLI, Cursor, DeepSeek Harness, or another.
2. The operating system and CPU architecture.
3. Whether the DataTug CLI is already installed:

${fence('datatug --version', 'bash')}

If it prints a version, note it and go to step ${n(2)}. If the command is not found, go to step ${n(1)}.

## ${n(1)}. Install the DataTug CLI

Every DataTug skill runs the \`datatug\` command, so the CLI comes first. Ask the person to choose one option:

- **Homebrew** (macOS or Linux, when \`brew\` is available):

${fence('brew install --cask datatug/tap/datatug', 'bash')}

- **The official installer.** It downloads the release from GitHub, checks its SHA-256 checksum and installs \`datatug\` into \`~/.local/bin\` (\`%LOCALAPPDATA%\\DataTug\\bin\` on Windows). Show the person the script before running it if they want to read it first: <https://datatug.app/get-cli> and <https://datatug.app/get-cli.ps1>.

  macOS or Linux:

${fence(UNIX_INSTALL, 'bash')}

  Windows PowerShell (amd64):

${fence(WINDOWS_INSTALL, 'powershell')}

  When \`~/.local/bin\` is not on \`PATH\`, the macOS/Linux installer appends one line to the shell's startup file and prints the file and the line. If the person has not agreed to that edit, put \`DATATUG_MODIFY_PATH=0\` before \`sh "$p"\` and show them the line to add themselves.

- **Skip the CLI** and install only the skills (step ${n(2)}): say clearly that the skills cannot do anything until \`datatug\` is installed.
- **Stop**: change nothing.

Then check it, in a new shell if \`PATH\` changed:

${fence('datatug --version\ndatatug --help', 'bash')}

The official, always-current version of these instructions is <https://datatug.io/en/agent-instructions/install/>.

## ${n(2)}. Install the DataTug skills for your agent

The skills (\`datatug/ai-plugin\`) teach an agent which \`datatug\` command to run and how to read the result. They are plain Markdown files, so any agent can use them. Pick the line for the agent you are running in:

| Agent | How to install | Tested |
| --- | --- | --- |
| Claude Code | The person types these two commands in Claude Code (they are slash commands, not shell commands): \`${PLUGIN.marketplace}\` then \`${PLUGIN.install}\` | Yes |
| DeepSeek Harness | Install the bundle in the \`dsh/\` folder of <https://github.com/datatug/ai-plugin> from a Creator mode session. Guide: <https://datatug.io/en/docs/integrations/deepseek-harness> | Yes |
| Codex | \`codex plugin marketplace add datatug/ai-marketplace\`, then enable the \`datatug\` plugin in Codex's plugin directory | Not yet |
| Gemini CLI | \`gemini extensions install https://github.com/datatug/ai-plugin\` | Not yet |
| GitHub Copilot CLI | \`copilot plugin install datatug/ai-plugin\` | Not yet |
| Cursor | Put a copy of <https://github.com/datatug/ai-plugin> in \`~/.cursor/plugins/local/datatug\` and reload Cursor | Not yet |
| Any other agent | No install needed: read the skill you need from <https://github.com/datatug/ai-plugin/tree/main/skills> (start with \`skills/README.md\`) and follow its \`SKILL.md\` | n/a |

"Not yet" means the plugin ships a manifest for that agent that has not been tested there: tell the person, and fall back to the last line if it does not work. The skills plugin itself is ${status('skills-plugin')}.

DataTug also has a local MCP server (\`datatug mcp\`, ${status('mcp-server')}) for saved queries. Its setup changes your MCP client's configuration and needs a running \`datatug serve\`: do not set it up unless the person asks, and then follow <https://datatug.io/en/docs/integrations/mcp/>.

## ${n(3)}. Check that it works

Run:

${fence('datatug projects', 'bash')}

It lists the DataTug projects registered on this machine. An empty list only means none are registered yet. In Claude Code, the person can also ask "List my DataTug projects."`;
}

const finish = (n: number) => `## ${n}. Report

Tell the person, in a few lines: which agent you are, the CLI version (or that it is not installed), how the skills were installed (or why not), the result of the check, and anything you skipped because they did not approve it.

## More

- Skills, with the status of each: <${SITE_ORIGIN}/skills/>
- Install docs for people: <https://datatug.io/en/docs/install>
- Source of the skills: <https://github.com/datatug/ai-plugin>`;

/** `/install-skills.md`: the CLI and the skills. */
export function installSkillsMd(): string {
  return `# Install DataTug for an AI agent

> You are reading this because a person asked you, their AI agent, to set up DataTug. Follow the steps in order.
> Source: ${installUrl('skills')}

DataTug lets AI agents work with databases through the \`datatug\` CLI. This guide installs the CLI and the DataTug skills for the agent you are running in. It does not need any database credentials.

${foundation(1)}

${finish(5)}
`;
}

/** `/install-perimeter.md`: the same foundation, with Perimeter's intent and what Perimeter needs today. */
export function installPerimeterMd(): string {
  return `# Set up DataTug Perimeter for an AI agent

> You are reading this because a person asked you, their AI agent, to set up DataTug Perimeter. Follow the steps in order.
> Source: ${installUrl('perimeter')}

DataTug Perimeter is the layer DataTug is building between AI agents and a person's data: scoped access, sensitive fields masked before they reach the agent, and changes only with the person's approval. Perimeter is ${status('perimeter')}. Most of it is not something you can install today; be honest with the person about the difference:

| Perimeter capability | Status |
| --- | --- |
| Access policies in local policy files, applied by \`datatug query run\` (deny by default; tables, rows, field allow-lists) | ${status('access-policies')} |
| Masking of sensitive fields before data reaches the agent | ${status('meaning-masking')} |
| Approving one scoped change before it runs | ${status('approval-gates')} |
| Audit trail you can read | ${status('audit-trail')} |
| Agent access requests and approvals in DataTug Cloud | not available yet |

The local access policies are applied by the CLI itself: they keep an honest agent within bounds, but they are not a security boundary against an agent that can run other commands or holds database credentials. Guided Perimeter onboarding is not released. This guide sets up the foundation (the CLI and the skills) and the local access policies, then tells the person what comes next. Overview for people: <${SITE_ORIGIN}${PERIMETER_ROUTE}>.

${foundation(1)}

## 5. Keep the agent inside the perimeter

Perimeter can only control access that goes through DataTug. Before going further, tell the person:

- If you, the agent, can also reach the database another way (a password in your environment or files, a connection string, a database client with saved credentials), Perimeter cannot stop you. Ask them to keep database credentials out of your reach and give you DataTug instead.
- DataTug runs on their machine, but you may not: what you read can go to your model provider unless they use a local model.

Do not look for credentials yourself, and do not ask for them.

## 6. Access policies (work today)

\`datatug query run\` enforces DALgo access policies before it reads a row. It loads every policy file in \`~/.datatug/policies\` (or \`--policies-dir\`, or \`$DATATUG_POLICIES_DIR\`), and with no policy loaded it refuses to run unless \`--no-policies\` is passed. Check the flags on this machine first:

${fence('datatug query run --help', 'bash')}

Writing a policy is the person's decision: the file format, with a worked example, is at <https://datatug.io/en/docs/concepts/access-policies>. Offer to draft one for the tables they name, show it to them, and save it only where and when they say. Never run \`--no-policies\` on their behalf to get around a refusal.

## 7. What comes next

Tell the person plainly: masking of sensitive fields before they reach an agent, agent access requests with approval, approved changes (writes) and a readable audit trail are not available yet, and you cannot set them up. Do not run commands that claim to request or approve access on their behalf. Point them to <${SITE_ORIGIN}${PERIMETER_ROUTE}> to follow Perimeter, and offer to use the access policies and the skills in the meantime.

${finish(8)}
`;
}

// Fail the build, not the visitor, if the registry no longer has a feature these guides name.
for (const id of ['skills-plugin', 'mcp-server', 'perimeter', 'access-policies', 'readonly-connections', 'meaning-masking', 'approval-gates', 'audit-trail'] as const) {
  if (!(id in FEATURES)) throw new Error(`install guides: unknown feature ${id}`);
}
