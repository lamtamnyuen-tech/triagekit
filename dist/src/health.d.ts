import type { HealthReport } from "./types.js";
export interface CodeownersRule {
    pattern: string;
    owners: string[];
    matcher: RegExp;
}
/** Parses a CODEOWNERS file. Malformed lines are reported back to the caller. */
export declare function parseCodeowners(content: string): {
    rules: CodeownersRule[];
    warnings: string[];
};
export declare function findCodeownersFile(root: string): string | null;
/** A directory is covered when at least one CODEOWNERS rule with owners matches it. */
export declare function isCovered(rules: CodeownersRule[], target: string): boolean;
export declare function analyzeHealth(root?: string): HealthReport;
/** Top-level directories that hold code, ignoring tooling and build output. */
export declare function listSourceDirs(root: string): string[];
export declare function renderHealthMarkdown(report: HealthReport): string;
