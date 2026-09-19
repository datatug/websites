# AI installation acceptance plan

Use this plan whenever DataTug changes its CLI installer or AI onboarding instructions.

## Isolation

1. Work only in a WB-managed worktree created from the current remote target.
2. Use a unique temporary home, installation directory, and tool directory for every test.
3. Construct the test `PATH` explicitly so no preinstalled `datatug` binary can satisfy verification. Do not uninstall or rename the user's real binary merely to make a test pass.
4. Stub release downloads locally. Fixtures must include a release redirect, archive, versioned checksum manifest, extracted executable, and deterministic OS/architecture detection.
5. Clean every temporary directory after the test, including failure paths.

## Automated assertions

- Parse the POSIX installer with `sh -n`.
- Run the POSIX installer against fixtures and assert the expected file is installed.
- Substitute a wrong digest and assert installation fails without creating or replacing the destination.
- Statically assert the PowerShell installer resolves amd64 correctly, uses the versioned checksum manifest, hashes with SHA-256, and contains no Go fallback. Run it natively when a Windows/PowerShell CI runner is available.
- Assert the homepage, install page, agent instructions, `llms.txt`, `robots.txt`, and sitemap all reference the canonical paths.
- Assert the website-served scripts are byte-for-byte identical to the reviewed CLI repository scripts before landing the coordinated change.
- Build and type-check the website.

For the **skills-only** branch, use a harness with a published DataTug skill, begin with `datatug` absent from the isolated `PATH`, and assert that:

- the agent identifies skills-only as a separate authorized choice;
- installing the skill does not install or claim to install the CLI;
- the agent reports that CLI-backed skill actions remain unavailable until the CLI is installed; and
- an unsupported harness produces an explanation and a new authorization request, not an automatic switch to a CLI installation.

CLI help and TUI shape are asserted by Go unit tests against the Cobra command tree. Do not launch the interactive TUI as an installation acceptance test.

## Independent agent review

Give a Luna reviewer the rendered instructions and test evidence from the isolated environment. Ask it to look for authorization gaps, dependency assumptions, checksum bypasses, unsafe replacement, unsupported platforms, stale URLs, and false success claims. Apply material findings, rerun the focused tests, and request a re-review.

## Live verification

After landing and deployment, fetch each public URL, check its HTTP status and content, and compare the served installer SHA-256 digests with the canonical repository scripts. Record the exact landed commits and deployment/check receipts.
