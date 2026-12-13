import type { ItemType, Priority } from "./types.js";
export interface RuleMatch {
    /** Case-insensitive regular expression tested against the title. */
    title?: string;
    /** Case-insensitive regular expression tested against the body. */
    body?: string;
    /** Exact label name (case-insensitive). */
    label?: string;
    /** Exact author login (case-insensitive). */
    author?: string;
}
export interface Rule {
    name?: string;
    /** Every field present in `match` must hold for the rule to apply. */
    match: RuleMatch;
    addLabels?: string[];
    type?: ItemType;
    priority?: Priority;
}
export interface TriagekitConfig {
    /** Days without activity before an item is reported as stale. */
    staleDays: number;
    /** Days without maintainer activity before an item is reported as waiting on the reporter. */
    needsInfoDays: number;
    /** Cosine similarity above which two items are treated as duplicates. */
    duplicateThreshold: number;
    /** Minimum cosine similarity reported as a "related item" hint. */
    relatedThreshold: number;
    /** Label vocabulary used when suggesting labels. */
    prefix: {
        type: string;
        priority: string;
    };
    ignore: {
        labels: string[];
        authors: string[];
    };
    rules: Rule[];
}
export declare const DEFAULT_CONFIG: TriagekitConfig;
export declare class ConfigError extends Error {
    constructor(message: string);
}
/** The file name looked up in the working directory when `--config` is omitted. */
export declare const CONFIG_FILE = "triagekit.config.json";
export declare function findConfigFile(cwd?: string): string | null;
export declare function loadConfig(path: string | null): TriagekitConfig;
/** Validates user input and merges it over the defaults. */
export declare function normalizeConfig(input: unknown, source?: string): TriagekitConfig;
export interface RuleTarget {
    title: string;
    body: string;
    labels: string[];
    author: string;
}
export declare function matchesRule(rule: Rule, target: RuleTarget): boolean;
