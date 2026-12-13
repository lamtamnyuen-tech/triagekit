import type { TriagekitConfig } from "./config.js";
import type { ItemState, ItemType, PrioritySignal, QueueItem, TriageItem, TypeSignal } from "./types.js";
export interface ClassifyContext {
    config: TriagekitConfig;
    now: Date;
}
/** Detects the change type from labels first, then keyword density. */
export declare function detectType(item: QueueItem): TypeSignal;
/** Produces a transparent priority score plus the reasons behind it. */
export declare function scorePriority(item: QueueItem, type: ItemType, ageDays: number): PrioritySignal;
interface StateSignals {
    state: ItemState;
    reasons: string[];
}
/** Rule based triage state. Duplicate detection is applied later. */
export declare function detectState(item: QueueItem, type: ItemType, idleDays: number, config: TriagekitConfig): StateSignals;
/**
 * A cheap "does this report give a maintainer something to work with?" check.
 * It only applies to bug reports; feature requests legitimately start vague.
 */
export declare function missingReportDetails(item: QueueItem, type: ItemType): string[];
export declare function buildTriageItem(item: QueueItem, context: ClassifyContext): TriageItem;
export {};
