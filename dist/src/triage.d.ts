import type { TriagekitConfig } from "./config.js";
import type { Priority, QueueItem, TriageItem, TriageReport, TriageSummary } from "./types.js";
export declare const PRIORITY_ORDER: Record<Priority, number>;
export declare function isIgnored(item: QueueItem, config: TriagekitConfig): boolean;
/** Turns a raw queue export into a report: classification, dedupe and counts. */
export declare function analyzeQueue(items: QueueItem[], config: TriagekitConfig, now?: Date): TriageReport;
export declare function summarize(items: TriageItem[], ignored?: number): TriageSummary;
export type Gate = "p0" | "p1" | "security" | "duplicate" | "stale";
/** Items that should fail a CI gate for the given threshold. */
export declare function failingItems(report: TriageReport, gate: Gate): TriageItem[];
export declare function parseGate(value: string): Gate | null;
