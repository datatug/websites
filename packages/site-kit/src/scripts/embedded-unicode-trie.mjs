/**
 * fontkit v3 (the handwriting, src/handwriting.ts) reads Unicode properties
 * through unicode-properties, whose Node build loads its data file next to
 * itself: readFileSync(new URL('./data.trie', import.meta.url)). Bundled into
 * a site's prerender chunk, that file is not beside the chunk, and the build
 * fails with ENOENT on data.trie. This plugin picks the package's own
 * browser build instead, which carries the same data inline (base64), so the
 * bundle needs no file at run time.
 */
export function embeddedUnicodeTrie() {
  return {
    name: 'datatug-embedded-unicode-trie',
    enforce: 'pre',
    resolveId(id, importer) {
      if (id !== '#binary-trie' || !importer || !/[\\/]unicode-properties[\\/]/.test(importer)) return null;
      return this.resolve('./binaryTrie.browser.js', importer, { skipSelf: true });
    },
  };
}
