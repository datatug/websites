/**
 * Reads a Workers Assets `_headers` file into its rules, by path: a rule starts at an unindented line (the path pattern) and owns the
 * indented lines that follow it (up to the next path). Blank lines separate nothing: the order of the blocks is not relied on.
 * Returns a Map of path pattern -> the trimmed header lines (a `! Name` line detaches a header).
 */
export function headerBlocks(text) {
  const blocks = new Map();
  let current = null;
  for (const line of text.split('\n')) {
    if (line.trim() === '') continue;
    if (/^\s/.test(line)) current?.push(line.trim());
    else {
      const path = line.trim();
      if (!blocks.has(path)) blocks.set(path, []);
      current = blocks.get(path);
    }
  }
  return blocks;
}
