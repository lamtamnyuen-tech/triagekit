import type { TriageItem, TriageReport } from "./types.js";
export interface DigestOptions {
    /** Adds `-R owner/repo` to the suggested `gh` commands. */
    repo?: string | null;
    /** Maximum rows per section in the Markdown digest. */
    limit?: number;
}
export declare function triageCommand(item: TriageItem, repo?: string | null): string;
export declare function duplicateCommand(item: TriageItem, repo?: string | null): string;
/** Renders the digest that maintainers paste into a weekly update or an issue. */
export declare function renderMarkdown(report: TriageReport, options?: DigestOptions): string;
/** Compact terminal view: the headline numbers plus the top of the queue. */
export declare function renderTerminal(report: TriageReport, options?: {
    limit?: number;
    color?: boolean;
}): string;
