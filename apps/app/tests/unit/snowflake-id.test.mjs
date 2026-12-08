import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  DISCORD_EPOCH,
  EXAMPLE_ISO,
  EXAMPLE_SMALLEST_ID,
  EXAMPLE_SNOWFLAKE_ID,
  EXAMPLE_TIMESTAMP_MS,
  TWITTER_EPOCH,
  UNIX_EPOCH,
  decodeSnowflakeId,
  smallestSnowflakeId,
  snowflakeDecodeStatus,
  snowflakeSplitClause,
  snowflakeSplitLabels,
} from '../../src/lib/snowflake-id.ts';

test('the worked example decodes with the Twitter epoch to 2026-01-01 00:00:00.000 UTC, machine 35 and sequence 5', () => {
  const decoded = decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, TWITTER_EPOCH);
  assert.equal(decoded.ok, true);
  assert.equal(decoded.iso, EXAMPLE_ISO);
  assert.equal(decoded.iso, '2026-01-01T00:00:00.000Z');
  assert.equal(decoded.timestampMs, EXAMPLE_TIMESTAMP_MS);
  assert.equal(decoded.timestampMs, '1767225600000');
  assert.equal(decoded.machineId, '35');
  assert.equal(decoded.datacenterId, '1');
  assert.equal(decoded.workerId, '3');
  assert.equal(decoded.sequence, '5');
});

test('machine id and sequence do not depend on the epoch, and the timestamp does', () => {
  const twitter = decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, TWITTER_EPOCH);
  const discord = decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, DISCORD_EPOCH);
  const unix = decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, UNIX_EPOCH);
  assert.equal(discord.machineId, '35');
  assert.equal(discord.sequence, '5');
  assert.equal(unix.machineId, '35');
  assert.equal(unix.sequence, '5');
  assert.notEqual(discord.iso, twitter.iso);
  assert.notEqual(unix.timestampMs, twitter.timestampMs);
  assert.equal(unix.timestampMs, (BigInt(EXAMPLE_SNOWFLAKE_ID) >> 22n).toString());
});

test('a zero ID is the epoch itself, and a hand-packed ID round-trips the 5-bit split', () => {
  const zero = decodeSnowflakeId('0', TWITTER_EPOCH);
  assert.equal(zero.iso, '2010-11-04T01:42:54.657Z');
  assert.equal(zero.machineId, '0');
  assert.equal(zero.sequence, '0');
  const discordZero = decodeSnowflakeId('0', DISCORD_EPOCH);
  assert.equal(discordZero.iso, '2015-01-01T00:00:00.000Z');
  const packed = ((35n << 12n) | 5n).toString();
  const decoded = decodeSnowflakeId(packed, TWITTER_EPOCH);
  assert.equal(decoded.machineId, '35');
  assert.equal(decoded.datacenterId, '1');
  assert.equal(decoded.workerId, '3');
  assert.equal(decoded.sequence, '5');
  assert.equal(decoded.timestampMs, TWITTER_EPOCH);
});

test('the ID is trimmed, leading zeros are kept as the same integer, and bad IDs name the problem', () => {
  assert.equal(decodeSnowflakeId(`  ${EXAMPLE_SNOWFLAKE_ID}\n`, TWITTER_EPOCH).iso, EXAMPLE_ISO);
  assert.equal(decodeSnowflakeId(`00${EXAMPLE_SNOWFLAKE_ID}`, TWITTER_EPOCH).sequence, '5');
  assert.equal(decodeSnowflakeId('', TWITTER_EPOCH).error, 'Enter a Snowflake ID. Use digits only.');
  assert.match(decodeSnowflakeId('2006abc', TWITTER_EPOCH).error, /digits only/);
  assert.match(decodeSnowflakeId('2,006', TWITTER_EPOCH).error, /digits only/);
  assert.match(decodeSnowflakeId('+5', TWITTER_EPOCH).error, /digits only/);
  assert.match(decodeSnowflakeId('-1', TWITTER_EPOCH).error, /digits only/);
  assert.match(decodeSnowflakeId('9223372036854775808', TWITTER_EPOCH).error, /63 bits/);
  const max = decodeSnowflakeId('9223372036854775807', UNIX_EPOCH);
  assert.equal(max.ok, true);
  assert.equal(max.sequence, (9223372036854775807n & 4095n).toString());
});

test('the smallest ID for the worked example is the page formula, and the boundaries hold', () => {
  const fromIso = smallestSnowflakeId(EXAMPLE_ISO, TWITTER_EPOCH);
  const fromMs = smallestSnowflakeId(EXAMPLE_TIMESTAMP_MS, TWITTER_EPOCH);
  const fromPageText = smallestSnowflakeId('2026-01-01 00:00:00.000 UTC', TWITTER_EPOCH);
  assert.equal(fromIso.id, EXAMPLE_SMALLEST_ID);
  assert.equal(fromMs.id, EXAMPLE_SMALLEST_ID);
  assert.equal(fromPageText.id, EXAMPLE_SMALLEST_ID);
  assert.equal(fromIso.id, '2006515713438646272');
  const justInside = smallestSnowflakeId((BigInt(TWITTER_EPOCH) + (1n << 41n) - 1n).toString(), TWITTER_EPOCH);
  assert.equal(justInside.ok, true);
  assert.match(smallestSnowflakeId((BigInt(TWITTER_EPOCH) + (1n << 41n)).toString(), TWITTER_EPOCH).error, /too far after the epoch/);
  assert.match(smallestSnowflakeId('2010-01-01T00:00:00.000Z', TWITTER_EPOCH).error, /before the selected epoch/);
  assert.match(smallestSnowflakeId('2026-02-31T00:00:00.000Z', TWITTER_EPOCH).error, /ISO 8601/);
  assert.match(smallestSnowflakeId('2026-01-01T00:00:00', TWITTER_EPOCH).error, /ISO 8601/);
  assert.match(smallestSnowflakeId('', TWITTER_EPOCH).error, /ISO 8601/);
});

test('a custom epoch is a whole number of milliseconds, including a negative one', () => {
  const decoded = decodeSnowflakeId('0', '-1000');
  assert.equal(decoded.iso, '1969-12-31T23:59:59.000Z');
  assert.match(decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, '').error, /epoch/);
  assert.match(decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, '12.5').error, /digits only/);
  assert.match(decodeSnowflakeId('0', (1n << 60n).toString()).error, /outside the range/);
});

test('the 5-bit labels follow the epoch control: Twitter and Unix, Discord, then Custom', () => {
  const twitter = { high: 'Datacenter id (high 5 bits)', low: 'Worker id (low 5 bits)' };
  assert.deepEqual(snowflakeSplitLabels(TWITTER_EPOCH), twitter);
  assert.deepEqual(snowflakeSplitLabels(UNIX_EPOCH), twitter);
  assert.deepEqual(snowflakeSplitLabels(DISCORD_EPOCH), {
    high: 'Internal worker ID (5 bits)',
    low: 'Internal process ID (5 bits)',
  });
  assert.deepEqual(snowflakeSplitLabels('custom'), {
    high: 'Machine bits (5 + 5), high 5',
    low: 'Machine bits (5 + 5), low 5',
  });
  assert.equal(snowflakeSplitClause(TWITTER_EPOCH, '1', '3'), 'datacenter 1, worker 3');
  assert.equal(snowflakeSplitClause(UNIX_EPOCH, '1', '3'), 'datacenter 1, worker 3');
  assert.equal(snowflakeSplitClause(DISCORD_EPOCH, '1', '3'), 'internal worker ID 1, internal process ID 3');
  assert.equal(snowflakeSplitClause('custom', '1', '3'), 'machine bits (5 + 5), high 5 is 1, low 5 is 3');
  const decoded = decodeSnowflakeId(EXAMPLE_SNOWFLAKE_ID, TWITTER_EPOCH);
  assert.equal(
    snowflakeDecodeStatus(TWITTER_EPOCH, decoded),
    '2026-01-01T00:00:00.000Z. Milliseconds since 1970: 1767225600000. Machine id 35, datacenter 1, worker 3. Sequence 5.',
  );
  const discordStatus = snowflakeDecodeStatus(DISCORD_EPOCH, decoded);
  assert.match(discordStatus, /internal worker ID 1, internal process ID 3/);
  assert.doesNotMatch(discordStatus, /datacenter/);
  const customStatus = snowflakeDecodeStatus('custom', decoded);
  assert.match(customStatus, /machine bits \(5 \+ 5\), high 5 is 1, low 5 is 3/);
  assert.doesNotMatch(customStatus, /datacenter|internal worker|internal process/);
});

test('the learn page builds the decoder from this module and does not send the ID anywhere', () => {
  const page = readFileSync(new URL('../../src/pages/en/learn/sql/snowflake-id.astro', import.meta.url), 'utf8');
  assert.match(page, /from '\.\.\/\.\.\/\.\.\/\.\.\/lib\/snowflake-id'/);
  assert.match(page, /decodeSnowflakeId/);
  assert.match(page, /smallestSnowflakeId/);
  assert.match(page, /id="decoder"/);
  assert.match(page, /nothing you type is sent anywhere/);
  assert.match(page, /onsubmit="return false"/);
  assert.match(page, /There is no separate Snowflake-ID decoder command in the DataTug CLI/);
  assert.match(page, /not a CLI feature/);
  assert.doesNotMatch(page, /LinkedIn/);
  assert.match(page, /snowflakeSplitLabels\(epochSelect\.value\)/);
  assert.match(page, /snowflakeDecodeStatus\(epochSelect\.value, result\)/);
  assert.match(page, /data-snowflake-label="high"/);
  assert.match(page, /data-snowflake-label="low"/);
});
