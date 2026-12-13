/** Small helpers with no external dependencies. */
export declare function parseDate(value: string | null | undefined, fallback: Date): Date;
export declare function daysBetween(from: Date, to: Date): number;
export declare function isoDate(date: Date): string;
/** Normalizes the many shapes `labels` can take in exported JSON. */
export declare function labelNames(labels: QueueItemLabels): string[];
type QueueItemLabels = Array<string | {
    name?: string | null;
}> | null | undefined;
export declare function authorLogin(author: QueueItemAuthor): string;
type QueueItemAuthor = {
    login?: string | null;
} | string | null | undefined;
export declare function pad(value: string, width: number): string;
export declare function truncate(value: string, width: number): string;
/** Escapes characters that would break a Markdown table cell. */
export declare function mdCell(value: string): string;
export declare function percentage(part: number, whole: number): number;
/** Converts a gitignore-style path pattern into a regular expression. */
export declare function globToRegExp(pattern: string): RegExp;
declare const ANSI: {
    readonly reset: "\u001B[0m";
    readonly bold: "\u001B[1m";
    readonly dim: "\u001B[2m";
    readonly red: "\u001B[31m";
    readonly green: "\u001B[32m";
    readonly yellow: "\u001B[33m";
    readonly blue: "\u001B[34m";
    readonly magenta: "\u001B[35m";
    readonly cyan: "\u001B[36m";
};
export type ColorName = keyof Omit<typeof ANSI, "reset">;
export declare function makePainter(enabled: boolean): (text: string, ...colors: ColorName[]) => string;
export declare function isInteractive(): boolean;
export declare function unique<T>(values: T[]): T[];
export {};
