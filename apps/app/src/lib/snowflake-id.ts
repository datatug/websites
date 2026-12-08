/**
 * Decode a Snowflake ID, and build the smallest ID for a millisecond, with the shifts
 * the Snowflake ID learn page already prints.
 *
 * Layout: 1 unused sign bit, 41 bits of milliseconds since a custom epoch, 10 bits of
 * machine id (Twitter splits those into 5 bits of datacenter and 5 of worker), 12 bits
 * of sequence. Discord's docs use the same 22 low bits and a different epoch.
 * IDs are larger than Number.MAX_SAFE_INTEGER, so every value stays a bigint.
 */

export const EXAMPLE_SNOWFLAKE_ID = '2006515713438789637';
export const TWITTER_EPOCH = '1288834974657';
export const DISCORD_EPOCH = '1420070400000';
export const UNIX_EPOCH = '0';
export const EXAMPLE_TIMESTAMP_MS = '1767225600000';
export const EXAMPLE_ISO = '2026-01-01T00:00:00.000Z';
export const EXAMPLE_SMALLEST_ID = '2006515713438646272';

const SIGN_LIMIT = 1n << 63n;
const TIMESTAMP_LIMIT = 1n << 41n;
const MAX_DATE_MS = 8_640_000_000_000_000n;

export type SnowflakeFields = {
  iso: string;
  timestampMs: string;
  machineId: string;
  datacenterId: string;
  workerId: string;
  sequence: string;
};

export type SnowflakeField = 'id' | 'epoch' | 'time';
export type SnowflakeResult = ({ ok: true } & SnowflakeFields) | { ok: false; error: string; field: SnowflakeField };
export type SmallestResult = { ok: true; id: string } | { ok: false; error: string; field: SnowflakeField };

const ID_DIGITS = 'Use digits only. A Snowflake ID is a whole number from 0 up, with no letters, spaces, or punctuation.';
const ID_EMPTY = 'Enter a Snowflake ID. Use digits only.';
const ID_RANGE = 'That ID does not fit in 63 bits. Use a value from 0 to 9223372036854775807 so the sign bit stays 0.';
const EPOCH_EMPTY = 'Enter the epoch as a whole number of milliseconds.';
const EPOCH_DIGITS = 'Use digits only for the epoch, in milliseconds. A leading minus is allowed.';
const TIME_RANGE = 'That epoch puts the timestamp outside the range this page can show as a UTC time.';
const TIME_FORMAT = 'Enter a UTC time as ISO 8601, such as 2026-01-01T00:00:00.000Z, or as milliseconds since 1970. A space and a trailing "UTC" are also accepted.';
const TIME_BEFORE = 'That time is before the selected epoch, so no Snowflake ID exists for it.';
const TIME_AFTER = 'That time is too far after the epoch. The smallest ID would not fit in 63 bits.';

function fail(error: string, field: SnowflakeField): { ok: false; error: string; field: SnowflakeField } {
  return { ok: false, error, field };
}

type Parsed = { ok: true; value: bigint } | { ok: false; error: string; field: SnowflakeField };

function parseId(text: string): Parsed {
  const trimmed = text.trim();
  if (trimmed === '') return fail(ID_EMPTY, 'id');
  if (!/^\d+$/.test(trimmed)) return fail(ID_DIGITS, 'id');
  const value = BigInt(trimmed);
  if (value >= SIGN_LIMIT) return fail(ID_RANGE, 'id');
  return { ok: true, value };
}

function parseEpoch(text: string): Parsed {
  const trimmed = text.trim();
  if (trimmed === '') return fail(EPOCH_EMPTY, 'epoch');
  if (!/^-?\d+$/.test(trimmed)) return fail(EPOCH_DIGITS, 'epoch');
  return { ok: true, value: BigInt(trimmed) };
}

/** UTC ISO 8601 with milliseconds, or null when the instant is outside the range Date formats exactly. */
function formatIso(ms: bigint): string | null {
  if (ms > MAX_DATE_MS || ms < -MAX_DATE_MS) return null;
  if (ms > BigInt(Number.MAX_SAFE_INTEGER) || ms < BigInt(Number.MIN_SAFE_INTEGER)) return null;
  const date = new Date(Number(ms));
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

const ISO_UTC = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?(?:Z| UTC)$/i;

function parseTimestamp(text: string): Parsed {
  const trimmed = text.trim();
  if (trimmed === '') return fail(TIME_FORMAT, 'time');
  if (/^\d+$/.test(trimmed)) return { ok: true, value: BigInt(trimmed) };
  const match = ISO_UTC.exec(trimmed);
  if (!match) return fail(TIME_FORMAT, 'time');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6]);
  const fraction = (match[7] ?? '').padEnd(3, '0');
  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) return fail(TIME_FORMAT, 'time');
  const ms = Date.UTC(year, month - 1, day, hour, minute, second, Number(fraction));
  if (!Number.isSafeInteger(ms)) return fail(TIME_FORMAT, 'time');
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== year
    || check.getUTCMonth() !== month - 1
    || check.getUTCDate() !== day
    || check.getUTCHours() !== hour
    || check.getUTCMinutes() !== minute
    || check.getUTCSeconds() !== second
  ) return fail(TIME_FORMAT, 'time');
  return { ok: true, value: BigInt(ms) };
}

/** Read a Snowflake ID and an epoch, both as text, into the fields the page shows. */
export function decodeSnowflakeId(idText: string, epochText: string): SnowflakeResult {
  const epoch = parseEpoch(epochText);
  if (!epoch.ok) return epoch;
  const id = parseId(idText);
  if (!id.ok) return id;
  const timestampMs = (id.value >> 22n) + epoch.value;
  const iso = formatIso(timestampMs);
  if (iso === null) return fail(TIME_RANGE, 'epoch');
  return {
    ok: true,
    iso,
    timestampMs: timestampMs.toString(),
    machineId: ((id.value >> 12n) & 1023n).toString(),
    datacenterId: ((id.value >> 17n) & 31n).toString(),
    workerId: ((id.value >> 12n) & 31n).toString(),
    sequence: (id.value & 4095n).toString(),
  };
}

/**
 * Smallest Snowflake ID for one millisecond: (milliseconds since 1970 − epoch) shifted left by 22.
 * Machine id and sequence are both 0. The timestamp delta must fit in 41 bits.
 */
export function smallestSnowflakeId(timeText: string, epochText: string): SmallestResult {
  const epoch = parseEpoch(epochText);
  if (!epoch.ok) return epoch;
  const time = parseTimestamp(timeText);
  if (!time.ok) return time;
  const delta = time.value - epoch.value;
  if (delta < 0n) return fail(TIME_BEFORE, 'time');
  if (delta >= TIMESTAMP_LIMIT) return fail(TIME_AFTER, 'time');
  return { ok: true, id: (delta << 22n).toString() };
}

export type SnowflakeSplitLabels = {
  /** Bits 21–17. Twitter calls this the datacenter id. Discord calls it the internal worker ID. */
  high: string;
  /** Bits 16–12. Twitter calls this the worker id. Discord calls it the internal process ID. */
  low: string;
};

const TWITTER_SPLIT_LABELS: SnowflakeSplitLabels = {
  high: 'Datacenter id (high 5 bits)',
  low: 'Worker id (low 5 bits)',
};

const DISCORD_SPLIT_LABELS: SnowflakeSplitLabels = {
  high: 'Internal worker ID (5 bits)',
  low: 'Internal process ID (5 bits)',
};

const CUSTOM_SPLIT_LABELS: SnowflakeSplitLabels = {
  high: 'Machine bits (5 + 5), high 5',
  low: 'Machine bits (5 + 5), low 5',
};

/**
 * Names for the two 5-bit fields. `epochChoice` is the decoder's epoch control
 * ("custom", or a preset's millisecond value), not a typed custom epoch.
 * Twitter/X and Unix keep datacenter and worker. Discord uses the names in its docs.
 * Custom names the bits without picking a product. English only: the learn page is /en/.
 */
export function snowflakeSplitLabels(epochChoice: string): SnowflakeSplitLabels {
  if (epochChoice === DISCORD_EPOCH) return DISCORD_SPLIT_LABELS;
  if (epochChoice === 'custom') return CUSTOM_SPLIT_LABELS;
  return TWITTER_SPLIT_LABELS;
}

/** Machine-split clause of the decoder status. Twitter and Unix keep the published wording. */
export function snowflakeSplitClause(epochChoice: string, high: string, low: string): string {
  if (epochChoice === DISCORD_EPOCH) return `internal worker ID ${high}, internal process ID ${low}`;
  if (epochChoice === 'custom') return `machine bits (5 + 5), high 5 is ${high}, low 5 is ${low}`;
  return `datacenter ${high}, worker ${low}`;
}

/** Status sentence for one successful decode. The epoch choice selects the 5-bit names. */
export function snowflakeDecodeStatus(epochChoice: string, fields: SnowflakeFields): string {
  const clause = snowflakeSplitClause(epochChoice, fields.datacenterId, fields.workerId);
  return `${fields.iso}. Milliseconds since 1970: ${fields.timestampMs}. Machine id ${fields.machineId}, ${clause}. Sequence ${fields.sequence}.`;
}
