import type { QueueItem } from "./types.js";
export declare class InputError extends Error {
    constructor(message: string);
}
/** Reads the queue export from a file, or from stdin when `path` is `-`. */
export declare function readQueueInput(path: string): string;
/**
 * Accepts the JSON shapes produced by `gh issue list`, `gh pr list`,
 * `gh api` (a bare array) and `{ "items": [...] }` wrappers.
 */
export declare function parseQueue(json: string, source?: string): QueueItem[];
export declare function normalizeQueue(input: unknown, source?: string): QueueItem[];
