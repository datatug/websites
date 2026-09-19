import assert from 'node:assert/strict';
import { chmodSync, existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const installer = join(root, 'public', 'install', 'get-cli');
const windowsInstaller = join(root, 'public', 'install', 'get-cli.ps1');

function executable(path, source) {
  writeFileSync(path, source);
  chmodSync(path, 0o755);
}

function fakeRelease(t, actualChecksum, existingContents = null) {
  const testRoot = mkdtempSync(join(tmpdir(), 'datatug-installer-test.'));
  const tools = join(testRoot, 'tools');
  const fixture = join(testRoot, 'fixture');
  const home = join(testRoot, 'home');
  const bin = join(testRoot, 'installed');
  mkdirSync(tools);
  mkdirSync(fixture);
  mkdirSync(home);
  if (existingContents !== null) {
    mkdirSync(bin);
    writeFileSync(join(bin, 'datatug'), existingContents);
  }
  t.after(() => spawnSync('rm', ['-rf', testRoot]));

  const expected = 'a'.repeat(64);
  writeFileSync(join(fixture, 'datatug_1.2.3_checksums.txt'), `${expected}  datatug_1.2.3_darwin_arm64.tar.gz\n`);
  writeFileSync(join(fixture, 'archive'), 'fixture archive');
  executable(join(fixture, 'datatug'), "#!/bin/sh\nprintf 'datatug fixture\\n'\n");

  executable(join(tools, 'uname'), `#!/bin/sh
if [ "$1" = "-s" ]; then printf 'Darwin\\n'; else printf 'arm64\\n'; fi
`);
  executable(join(tools, 'curl'), `#!/bin/sh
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
  */releases/latest) printf 'https://github.com/datatug/datatug-cli/releases/tag/v1.2.3' ;;
  */datatug_1.2.3_checksums.txt) cp "$FIXTURE/datatug_1.2.3_checksums.txt" "$out" ;;
  *.tar.gz) cp "$FIXTURE/archive" "$out" ;;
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
cp "$FIXTURE/datatug" "$destination/datatug"
`);

  const result = spawnSync('sh', [installer], {
    encoding: 'utf8',
    env: {
      ...process.env,
      ACTUAL_CHECKSUM: actualChecksum,
      FIXTURE: fixture,
      HOME: home,
      DATATUG_INSTALL_DIR: bin,
      PATH: `${tools}:/usr/bin:/bin`,
    },
  });
  return { bin, expected, result };
}

test('direct installer has valid syntax and verifies a release in isolation', (t) => {
  const syntax = spawnSync('sh', ['-n', installer], { encoding: 'utf8' });
  assert.equal(syntax.status, 0, syntax.stderr);

  const source = readFileSync(installer, 'utf8');
  assert.match(source, /datatug_\$\{asset_version\}_checksums\.txt/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.doesNotMatch(source, /\bgo install\b/);

  const expected = 'a'.repeat(64);
  const success = fakeRelease(t, expected);
  assert.equal(success.result.status, 0, success.result.stderr);
  assert.ok(existsSync(join(success.bin, 'datatug')));
  assert.match(success.result.stdout, /Installed datatug v1\.2\.3/);
});

test('direct installer refuses a checksum mismatch before installing', (t) => {
  const existing = 'existing trusted datatug';
  const failed = fakeRelease(t, 'b'.repeat(64), existing);
  assert.notEqual(failed.result.status, 0);
  assert.match(failed.result.stderr, /checksum verification failed/);
  assert.equal(readFileSync(join(failed.bin, 'datatug'), 'utf8'), existing);
});

test('Windows installer requires the versioned checksum manifest', () => {
  const source = readFileSync(windowsInstaller, 'utf8');
  assert.match(source, /PROCESSOR_ARCHITEW6432/);
  assert.match(source, /datatug_\$\{AssetVersion\}_windows_amd64\.zip/);
  assert.match(source, /datatug_\$\{AssetVersion\}_checksums\.txt/);
  assert.match(source, /Get-FileHash -Algorithm SHA256/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.match(source, /DestinationTemp/);
  assert.match(source, /Move-Item .*DestinationTemp .*Destination .*Force/);
  assert.doesNotMatch(source, /\bgo install\b/);
});
