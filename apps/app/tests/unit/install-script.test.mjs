import assert from 'node:assert/strict';
import { chmodSync, existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// apps/app/public/install/ is the ONE source of the CLI install scripts (datatug.app is their canonical home; datatug.io only redirects).
// The scripts are only ever run here against fake curl/uname/shasum/tar programs and temporary directories, never against the network.
const root = fileURLToPath(new URL('../..', import.meta.url));
/** The POSIX shell under test (`INSTALL_TEST_SH=dash` to try another). */
const SH = process.env.INSTALL_TEST_SH || 'sh';
const installer = join(root, 'public', 'install', 'get-cli');
const windowsInstaller = join(root, 'public', 'install', 'get-cli.ps1');

function executable(path, source) {
  writeFileSync(path, source);
  chmodSync(path, 0o755);
}

/**
 * Runs the installer against a fake release. `options`: actualChecksum (what the fake shasum reports), existingContents (a
 * previously installed binary), env (extra variables, `null` deletes one), version (the release the fake serves, default 1.2.3),
 * script (the text to feed to `sh` on stdin instead of running the file), noInstallDirVar (do not set DATATUG_INSTALL_DIR),
 * homeFiles (files to create under $HOME first, path to contents), binOnPath (put the install directory on PATH).
 */
function fakeRelease(t, options = {}) {
  const { actualChecksum = 'a'.repeat(64), existingContents = null, env = {}, version = '1.2.3', script = null, noInstallDirVar = false, homeFiles = {}, binOnPath = false } = options;
  const testRoot = mkdtempSync(join(tmpdir(), 'datatug-installer-test.'));
  const tools = join(testRoot, 'tools');
  const home = join(testRoot, 'home');
  const bin = join(testRoot, 'installed');
  const curlLog = join(testRoot, 'curl.log');
  mkdirSync(tools);
  mkdirSync(home);
  for (const [path, contents] of Object.entries(homeFiles)) {
    mkdirSync(dirname(join(home, path)), { recursive: true });
    writeFileSync(join(home, path), contents);
  }
  writeFileSync(curlLog, '');
  if (existingContents !== null) {
    mkdirSync(bin);
    writeFileSync(join(bin, 'datatug'), existingContents);
  }
  t.after(() => spawnSync('rm', ['-rf', testRoot]));

  executable(join(tools, 'uname'), `#!/bin/sh
if [ "$1" = "-s" ]; then printf 'Darwin\\n'; else printf 'arm64\\n'; fi
`);
  // the fake curl logs one line per call (its arguments) and serves the release from the URL alone
  executable(join(tools, 'curl'), `#!/bin/sh
printf '%s\\n' "$*" >> "$CURL_LOG"
out=
url=
previous=
for value in "$@"; do
  if [ "$previous" = "output" ]; then out=$value; previous=; continue; fi
  case "$value" in
    -o|-fsSLo) previous=output ;;
    http*) url=$value ;;
  esac
done
case "$url" in
  */releases/latest) printf 'https://github.com/datatug/datatug/releases/tag/v%s' "$SERVED_VERSION" ;;
  */datatug_*_checksums.txt) printf '%s  datatug_%s_darwin_arm64.tar.gz\\n' "$EXPECTED_CHECKSUM" "$SERVED_VERSION" > "$out" ;;
  *.tar.gz) printf 'fixture archive' > "$out" ;;
  *) exit 2 ;;
esac
`);
  executable(join(tools, 'shasum'), `#!/bin/sh
printf '%s  %s\\n' "$ACTUAL_CHECKSUM" "\${4}"
`);
  executable(join(tools, 'tar'), `#!/bin/sh
destination=
previous=
for value in "$@"; do
  if [ "$previous" = "destination" ]; then destination=$value; previous=; continue; fi
  [ "$value" = "-C" ] && previous=destination
done
printf '#!/bin/sh\\nprintf "datatug fixture\\\\n"\\n' > "$destination/datatug"
`);

  const environment = {
    ...process.env,
    ACTUAL_CHECKSUM: actualChecksum,
    EXPECTED_CHECKSUM: 'a'.repeat(64),
    SERVED_VERSION: version,
    CURL_LOG: curlLog,
    HOME: home,
    PATH: binOnPath ? `${tools}:${bin}:/usr/bin:/bin` : `${tools}:/usr/bin:/bin`,
    SHELL: '/bin/zsh',
    ...(noInstallDirVar ? {} : { DATATUG_INSTALL_DIR: bin }),
    ...env,
  };
  delete environment.DATATUG_VERSION;
  delete environment.DATATUG_MODIFY_PATH;
  delete environment.ZDOTDIR;
  delete environment.XDG_CONFIG_HOME;
  Object.assign(environment, env);
  for (const [k, v] of Object.entries(env)) if (v === null) delete environment[k];
  const result = script === null
    ? spawnSync(SH, [installer], { encoding: 'utf8', env: environment })
    : spawnSync(SH, [], { encoding: 'utf8', env: environment, input: script });
  const curlCalls = readFileSync(curlLog, 'utf8').split('\n').filter(Boolean);
  return { bin, home, result, curlCalls, environment };
}

test('direct installer has valid syntax, is clean under shellcheck and verifies a release in isolation', (t) => {
  const syntax = spawnSync('sh', ['-n', installer], { encoding: 'utf8' });
  assert.equal(syntax.status, 0, syntax.stderr);
  const lint = spawnSync('shellcheck', ['-s', 'sh', installer], { encoding: 'utf8' });
  if (lint.error) t.diagnostic('shellcheck is not installed: skipped');
  else assert.equal(lint.status, 0, lint.stdout);

  const source = readFileSync(installer, 'utf8');
  assert.match(source, /datatug_\$\{asset_version\}_checksums\.txt/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.doesNotMatch(source, /\bgo install\b/);

  const success = fakeRelease(t);
  assert.equal(success.result.status, 0, success.result.stderr);
  assert.ok(existsSync(join(success.bin, 'datatug')));
  assert.match(success.result.stdout, /Installed datatug v1\.2\.3/);
  assert.deepEqual(readdirSync(success.bin), ['datatug'], 'no temporary file is left in the destination directory');
});

test('direct installer refuses a checksum mismatch before installing', (t) => {
  const existing = 'existing trusted datatug';
  const failed = fakeRelease(t, { actualChecksum: 'b'.repeat(64), existingContents: existing });
  assert.notEqual(failed.result.status, 0);
  assert.match(failed.result.stderr, /checksum verification failed/);
  assert.equal(readFileSync(join(failed.bin, 'datatug'), 'utf8'), existing);
});

test('every curl call is https-only (also across redirects) and TLS 1.2 or newer', (t) => {
  const run = fakeRelease(t);
  assert.equal(run.result.status, 0, run.result.stderr);
  assert.equal(run.curlCalls.length, 3, 'the latest-release lookup, the checksums and the archive');
  for (const call of run.curlCalls) {
    assert.match(call, /--proto =https\b/, call);
    assert.match(call, /--proto-redir =https\b/, call);
    assert.match(call, /--tlsv1\.2\b/, call);
  }
  const source = readFileSync(installer, 'utf8');
  for (const line of source.split('\n').filter((l) => /^[^#]*\bcurl\b.*\bhttp|^\s*curl /.test(l))) assert.match(line, /--proto '=https'/, line);
});

test('DATATUG_VERSION accepts a strict semantic-version tag, a pre-release included', (t) => {
  for (const tag of ['v1.2.3', 'v0.78.0', 'v10.20.30', 'v1.2.3-rc.1', 'v1.0.0-beta']) {
    const run = fakeRelease(t, { version: tag.slice(1), env: { DATATUG_VERSION: tag } });
    assert.equal(run.result.status, 0, `${tag}: ${run.result.stderr}`);
    assert.match(run.result.stdout, new RegExp(`Installed datatug ${tag.replace(/\./g, '\\.')} `));
  }
});

test('DATATUG_VERSION rejects anything that is not a strict tag, before any download', (t) => {
  const bad = ['v1.2.3/../../x', 'v1.2.3/x', '../v1.2.3', 'v1..2', 'v1.2', 'v1.2.3.4', '1.2.3', 'v01.2.3', 'v1.2.3?x=1', 'v1.2.3#x', 'v1.2.3 ', 'v1.2.3\n../x', 'v1.2.3-', 'v1.2.3-a..b', 'v1.2.3%2f', 'vx.y.z', 'v1.2.3;id', '..', 'latest'];
  for (const tag of bad) {
    const run = fakeRelease(t, { env: { DATATUG_VERSION: tag } });
    assert.notEqual(run.result.status, 0, JSON.stringify(tag));
    assert.match(run.result.stderr, /release version must be a tag such as v0\.32\.0/, JSON.stringify(tag));
    assert.deepEqual(run.curlCalls, [], `${JSON.stringify(tag)}: nothing was downloaded`);
    assert.equal(existsSync(join(run.bin, 'datatug')), false, JSON.stringify(tag));
  }
});

test('a resolved "latest" tag is checked the same way', (t) => {
  const run = fakeRelease(t, { version: '1.2.3/../../evil' });
  assert.notEqual(run.result.status, 0);
  assert.match(run.result.stderr, /release version must be a tag/);
  assert.equal(run.curlCalls.length, 1, 'only the latest-release lookup was made');
});

test('DATATUG_INSTALL_DIR must be absolute; unset or empty means the default under $HOME', (t) => {
  for (const dir of ['relative/bin', '.', '~/bin', '-x']) {
    const run = fakeRelease(t, { env: { DATATUG_INSTALL_DIR: dir } });
    assert.notEqual(run.result.status, 0, dir);
    assert.match(run.result.stderr, /DATATUG_INSTALL_DIR must be an absolute path/, dir);
    assert.deepEqual(run.curlCalls, [], `${dir}: nothing was downloaded`);
  }
  for (const env of [{ DATATUG_INSTALL_DIR: '' }, { DATATUG_INSTALL_DIR: null }]) {
    const run = fakeRelease(t, { noInstallDirVar: true, env });
    assert.equal(run.result.status, 0, run.result.stderr);
    assert.ok(existsSync(join(run.home, '.local', 'bin', 'datatug')), 'installed under $HOME/.local/bin');
  }
  const noHome = fakeRelease(t, { noInstallDirVar: true, env: { HOME: '' } });
  assert.notEqual(noHome.result.status, 0);
  assert.match(noHome.result.stderr, /HOME is not set/);
});

test('the installer is one function called on the last line: a truncated `curl | sh` runs nothing', (t) => {
  const source = readFileSync(installer, 'utf8');
  const lines = source.split('\n');
  const last = lines.filter((l) => l.trim() !== '').at(-1);
  assert.equal(last, 'main "$@"', 'the call is the last line');
  // the whole script, piped to sh, installs
  const whole = fakeRelease(t, { script: source });
  assert.equal(whole.result.status, 0, whole.result.stderr);
  assert.ok(existsSync(join(whole.bin, 'datatug')));
  // every cut of it - at a line end, in the middle of a line, with the call cut short - installs nothing and downloads nothing
  const cuts = new Set();
  // (a cut must lose part of the call line or more: lines.length - 1 is the whole script without its final newline)
  for (let i = 1; i < lines.length - 1; i += 3) cuts.add(lines.slice(0, i).join('\n'));
  cuts.add(source.slice(0, source.lastIndexOf('main "$@"')));
  cuts.add(source.slice(0, source.lastIndexOf('main "$@"') + 6));
  cuts.add(source.slice(0, source.length - 20));
  cuts.add(source.slice(0, source.lastIndexOf('}') + 1));
  for (const cut of cuts) {
    const run = fakeRelease(t, { script: cut });
    assert.equal(existsSync(join(run.bin, 'datatug')), false, `a ${cut.length}-byte prefix installed something`);
    assert.deepEqual(run.curlCalls, [], `a ${cut.length}-byte prefix ran the downloader`);
  }
});

test('the destination temp file has an unpredictable name made by mktemp in the destination directory', () => {
  const source = readFileSync(installer, 'utf8');
  assert.match(source, /destination_tmp=\$\(mktemp "\$install_dir\/\.datatug\.install\.XXXXXX"\)/);
  assert.doesNotMatch(source, /\.install\.\$\$/);
});

test('PATH: when the install directory is not on PATH, one line is appended to the zsh startup file and the change is printed', (t) => {
  const run = fakeRelease(t);
  assert.equal(run.result.status, 0, run.result.stderr);
  const rc = join(run.home, '.zshrc');
  const line = `export PATH="${run.bin}:$PATH"`;
  const lines = readFileSync(rc, 'utf8').split('\n');
  assert.equal(lines.filter((l) => l === line).length, 1);
  const lineNumber = lines.indexOf(line) + 1;
  assert.ok(run.result.stdout.includes(`appended line ${lineNumber} to ${rc}:\n  ${line}\n`), run.result.stdout);
  assert.match(run.result.stdout, /DATATUG_MODIFY_PATH=0 skips this edit/);
});

test('PATH: an existing startup file is appended to, and a line already there is not written twice', (t) => {
  const existing = fakeRelease(t, { homeFiles: { '.zshrc': 'alias ll="ls -l"' } });
  assert.equal(existing.result.status, 0, existing.result.stderr);
  const line = `export PATH="${existing.bin}:$PATH"`;
  const contents = readFileSync(join(existing.home, '.zshrc'), 'utf8');
  assert.ok(contents.startsWith('alias ll="ls -l"\n'), 'the earlier contents are kept and the last line is ended');
  assert.ok(contents.endsWith(`\n${line}\n`));

});

test('PATH: rerunning the installer does not add the line again', (t) => {
  const first = fakeRelease(t);
  const rc = join(first.home, '.zshrc');
  const before = readFileSync(rc, 'utf8');
  const rerun = spawnSync(SH, [installer], { encoding: 'utf8', env: { ...process.env, ...first.environment } });
  assert.equal(rerun.status, 0, rerun.stderr);
  assert.equal(readFileSync(rc, 'utf8'), before);
  assert.match(rerun.stdout, /already has this line, so it was not changed/);
});

test('PATH: DATATUG_MODIFY_PATH=0 changes no startup file and prints the line to add', (t) => {
  const run = fakeRelease(t, { env: { DATATUG_MODIFY_PATH: '0' } });
  assert.equal(run.result.status, 0, run.result.stderr);
  assert.equal(existsSync(join(run.home, '.zshrc')), false);
  assert.ok(run.result.stdout.includes(`DATATUG_MODIFY_PATH=0, so no startup file was changed. Add this line to ${join(run.home, '.zshrc')}:\n  export PATH="${run.bin}:$PATH"`), run.result.stdout);
});

test('PATH: an install directory already on PATH changes nothing', (t) => {
  const run = fakeRelease(t, { binOnPath: true });
  assert.equal(run.result.status, 0, run.result.stderr);
  assert.deepEqual(readdirSync(run.home), []);
  assert.doesNotMatch(run.result.stdout, /PATH/);
});

test('PATH: the startup file follows the shell (bash on macOS, fish, anything else)', (t) => {
  const bash = fakeRelease(t, { env: { SHELL: '/bin/bash' } });
  assert.equal(bash.result.status, 0, bash.result.stderr);
  assert.match(readFileSync(join(bash.home, '.bash_profile'), 'utf8'), new RegExp(`^export PATH="${bash.bin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:\\$PATH"$`, 'm'));

  const fish = fakeRelease(t, { env: { SHELL: '/usr/local/bin/fish' } });
  assert.equal(fish.result.status, 0, fish.result.stderr);
  assert.ok(readFileSync(join(fish.home, '.config', 'fish', 'config.fish'), 'utf8').includes(`\nfish_add_path "${fish.bin}"\n`));

  const other = fakeRelease(t, { env: { SHELL: '/bin/ksh' } });
  assert.equal(other.result.status, 0, other.result.stderr);
  assert.ok(readFileSync(join(other.home, '.profile'), 'utf8').includes(`\nexport PATH="${other.bin}:$PATH"\n`));
});

test('PATH: a startup file that cannot be written never fails the install', (t) => {
  const run = fakeRelease(t, { homeFiles: { '.zshrc/keep': '' } });
  assert.equal(run.result.status, 0, run.result.stderr);
  assert.ok(existsSync(join(run.bin, 'datatug')));
  assert.match(run.result.stdout, /could not be written\. Add this line to it yourself/);
});

test('Windows installer requires the versioned checksum manifest and is hardened', () => {
  const source = readFileSync(windowsInstaller, 'utf8');
  assert.match(source, /PROCESSOR_ARCHITEW6432/);
  assert.match(source, /datatug_\$\{AssetVersion\}_windows_amd64\.zip/);
  assert.match(source, /datatug_\$\{AssetVersion\}_checksums\.txt/);
  assert.match(source, /Get-FileHash -Algorithm SHA256/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.match(source, /DestinationTemp/);
  assert.match(source, /Move-Item .*DestinationTemp .*Destination .*Force/);
  assert.doesNotMatch(source, /\bgo install\b/);
  // the version is a strict, anchored, case-sensitive semantic-version tag
  assert.match(source, /-cnotmatch '\^v\(0\|\[1-9\]\[0-9\]\*\)\\\.\(0\|\[1-9\]\[0-9\]\*\)\\\.\(0\|\[1-9\]\[0-9\]\*\)\(-\[0-9A-Za-z-\]\+\(\\\.\[0-9A-Za-z-\]\+\)\*\)\?\\z'/);
  // TLS 1.2 is enabled for Windows PowerShell 5.1, and the previous protocol setting is restored
  assert.match(source, /\$SavedProtocol -bor \[Net\.SecurityProtocolType\]::Tls12/);
  assert.match(source, /SecurityProtocol = \$SavedProtocol\n/);
  // the latest release comes from the /releases/latest redirect (no rate-limited API call)
  assert.match(source, /releases\/latest/);
  assert.doesNotMatch(source, /api\.github\.com/);
  // arm64 fails with its own message; an install dir is checked for being absolute; the temp name is random
  assert.match(source, /Windows on ARM64 is not supported yet/);
  assert.match(source, /DATATUG_INSTALL_DIR must be an absolute path/);
  assert.doesNotMatch(source, /\.install\.\$PID/);
  // nothing leaks into a session that ran `irm | iex`: the preference is set inside the function, which is called on the last line
  const lines = source.split('\n');
  assert.equal(lines.filter((l) => l.trim() !== '').at(-1), 'Install-DataTugCli');
  assert.doesNotMatch(source, /^\$ErrorActionPreference/m, 'no top-level $ErrorActionPreference');
  const functionStart = lines.findIndex((l) => l.startsWith('function Install-DataTugCli'));
  assert.ok(functionStart >= 0);
  assert.ok(lines.findIndex((l) => l.trim() === '$ErrorActionPreference = "Stop"') > functionStart, 'the preference is set inside the function');
  assert.deepEqual(lines.filter((l) => /^\S/.test(l) && !l.startsWith('#') && !l.startsWith('}')).map((l) => l.trim()), ['function Install-DataTugCli {', 'Install-DataTugCli'], 'only the function and its call at top level');
});

test('Windows installer parses and passes PSScriptAnalyzer errors, where PowerShell is installed', (t) => {
  const pwsh = spawnSync('pwsh', ['-NoProfile', '-Command', '$PSVersionTable.PSVersion.ToString()'], { encoding: 'utf8' });
  if (pwsh.error) return t.skip('pwsh is not installed');
  const parse = spawnSync('pwsh', ['-NoProfile', '-Command', `$e=$null; $t=$null; [void][System.Management.Automation.Language.Parser]::ParseFile($env:PS1, [ref]$t, [ref]$e); if ($e) { $e | ForEach-Object { $_.ToString() }; exit 1 }`], { encoding: 'utf8', env: { ...process.env, PS1: windowsInstaller } });
  assert.equal(parse.status, 0, parse.stdout + parse.stderr);
  const analyzer = spawnSync('pwsh', ['-NoProfile', '-Command', `if (-not (Get-Module -ListAvailable PSScriptAnalyzer)) { exit 3 }; $r = Invoke-ScriptAnalyzer -Path $env:PS1 -Severity Error; if ($r) { $r | Format-List | Out-String; exit 1 }`], { encoding: 'utf8', env: { ...process.env, PS1: windowsInstaller } });
  if (analyzer.status === 3) t.diagnostic('PSScriptAnalyzer is not installed: skipped');
  else assert.equal(analyzer.status, 0, analyzer.stdout + analyzer.stderr);
});
