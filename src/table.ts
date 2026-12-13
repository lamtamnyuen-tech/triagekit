import { mdCell } from "./util.js";

export type TableRow = string[];

/** Renders a GitHub-flavored Markdown table, padding cells for readability. */
export function formatTable(headers: string[], rows: TableRow[]): string[] {
  const safeHeaders = headers.map(mdCell);
  const safeRows = rows.map((row) => row.map(mdCell));
  const widths = safeHeaders.map((header, index) =>
    Math.max(
      header.length,
      ...safeRows.map((row) => visualWidth(row[index] ?? "")),
    ),
  );

  const render = (cells: string[]): string =>
    `| ${cells.map((cell, index) => padCell(cell, widths[index] ?? 0)).join(" | ")} |`;

  const lines = [render(safeHeaders), `| ${widths.map((width) => "-".repeat(Math.max(3, width))).join(" | ")} |`];
  for (const row of safeRows) lines.push(render(row));
  return lines;
}

/** Counts CJK glyphs as two columns so tables stay aligned in monospace fonts. */
export function visualWidth(value: string): number {
  let width = 0;
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    const wide =
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe30 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6);
    width += wide ? 2 : 1;
  }
  return width;
}

function padCell(value: string, width: number): string {
  const missing = width - visualWidth(value);
  return missing > 0 ? value + " ".repeat(missing) : value;
}
