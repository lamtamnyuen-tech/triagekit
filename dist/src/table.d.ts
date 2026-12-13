export type TableRow = string[];
/** Renders a GitHub-flavored Markdown table, padding cells for readability. */
export declare function formatTable(headers: string[], rows: TableRow[]): string[];
/** Counts CJK glyphs as two columns so tables stay aligned in monospace fonts. */
export declare function visualWidth(value: string): number;
