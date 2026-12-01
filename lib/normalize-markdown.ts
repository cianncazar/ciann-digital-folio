/**
 * Rebuilds GFM tables whose rows were collapsed onto a single line
 * (e.g. "| | |---|---| | **A** | b | | **C** | d |") so they render as tables.
 */
export function normalizeCollapsedTables(md: string): string {
  const sep = /(?:\|\s*:?-{3,}:?\s*)+\|/;
  return md
    .split("\n")
    .map((line) => {
      const m = line.match(sep);
      if (!m || m.index === undefined) return line;
      const before = line.slice(0, m.index);
      const after = line.slice(m.index + m[0].length);
      // Already a proper separator line: nothing after it.
      if (!after.trim() && !before.replace(/[|\s]/g, "")) return line;
      const cols = (m[0].match(/-{3,}/g) || []).length;
      const cells = after
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      if (!cells.length || cols < 1) return line;
      const row = (c: string[]) => `| ${c.join(" | ")} |`;
      const out = [row(Array(cols).fill(" ")), row(Array(cols).fill("---"))];
      for (let i = 0; i < cells.length; i += cols) {
        const r = cells.slice(i, i + cols);
        while (r.length < cols) r.push(" ");
        out.push(row(r));
      }
      return "\n" + out.join("\n") + "\n";
    })
    .join("\n");
}
