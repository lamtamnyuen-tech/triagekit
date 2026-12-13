import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
export const DEFAULT_CONFIG = {
    staleDays: 30,
    needsInfoDays: 7,
    duplicateThreshold: 0.5,
    relatedThreshold: 0.35,
    prefix: {
        type: "type:",
        priority: "priority:",
    },
    ignore: {
        labels: ["wontfix", "duplicate", "invalid", "stale"],
        authors: ["dependabot[bot]", "renovate[bot]", "github-actions[bot]"],
    },
    rules: [],
};
export class ConfigError extends Error {
    constructor(message) {
        super(message);
        this.name = "ConfigError";
    }
}
/** The file name looked up in the working directory when `--config` is omitted. */
export const CONFIG_FILE = "triagekit.config.json";
export function findConfigFile(cwd = process.cwd()) {
    const candidate = resolve(cwd, CONFIG_FILE);
    return existsSync(candidate) ? candidate : null;
}
export function loadConfig(path) {
    if (!path)
        return structuredClone(DEFAULT_CONFIG);
    if (!existsSync(path))
        throw new ConfigError(`Config file not found: ${path}`);
    let parsed;
    try {
        parsed = JSON.parse(readFileSync(path, "utf8"));
    }
    catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        throw new ConfigError(`Config file is not valid JSON: ${path} (${reason})`);
    }
    return normalizeConfig(parsed, path);
}
/** Validates user input and merges it over the defaults. */
export function normalizeConfig(input, source = "config") {
    if (input === null || typeof input !== "object" || Array.isArray(input)) {
        throw new ConfigError(`${source}: expected a JSON object at the top level`);
    }
    const raw = input;
    const config = structuredClone(DEFAULT_CONFIG);
    config.staleDays = readNumber(raw["staleDays"], config.staleDays, "staleDays", source, 1);
    config.needsInfoDays = readNumber(raw["needsInfoDays"], config.needsInfoDays, "needsInfoDays", source, 0);
    config.duplicateThreshold = readScore(raw["duplicateThreshold"], config.duplicateThreshold, "duplicateThreshold", source);
    config.relatedThreshold = readScore(raw["relatedThreshold"], config.relatedThreshold, "relatedThreshold", source);
    if (config.relatedThreshold > config.duplicateThreshold) {
        throw new ConfigError(`${source}: relatedThreshold (${config.relatedThreshold}) must not exceed duplicateThreshold (${config.duplicateThreshold})`);
    }
    if (raw["prefix"] !== undefined) {
        const prefix = raw["prefix"];
        if (prefix === null || typeof prefix !== "object") {
            throw new ConfigError(`${source}: "prefix" must be an object`);
        }
        const prefixRecord = prefix;
        if (prefixRecord["type"] !== undefined) {
            config.prefix.type = readString(prefixRecord["type"], "prefix.type", source);
        }
        if (prefixRecord["priority"] !== undefined) {
            config.prefix.priority = readString(prefixRecord["priority"], "prefix.priority", source);
        }
    }
    if (raw["ignore"] !== undefined) {
        const ignore = raw["ignore"];
        if (ignore === null || typeof ignore !== "object") {
            throw new ConfigError(`${source}: "ignore" must be an object`);
        }
        const ignoreRecord = ignore;
        if (ignoreRecord["labels"] !== undefined) {
            config.ignore.labels = readStringArray(ignoreRecord["labels"], "ignore.labels", source);
        }
        if (ignoreRecord["authors"] !== undefined) {
            config.ignore.authors = readStringArray(ignoreRecord["authors"], "ignore.authors", source);
        }
    }
    if (raw["rules"] !== undefined) {
        config.rules = readRules(raw["rules"], source);
    }
    return config;
}
const TYPES = [
    "security",
    "bug",
    "performance",
    "docs",
    "feature",
    "question",
    "chore",
    "unknown",
];
const PRIORITIES = ["P0", "P1", "P2", "P3"];
function readRules(value, source) {
    if (!Array.isArray(value))
        throw new ConfigError(`${source}: "rules" must be an array`);
    return value.map((entry, index) => {
        const where = `rules[${index}]`;
        if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
            throw new ConfigError(`${source}: ${where} must be an object`);
        }
        const rule = entry;
        const match = rule["match"];
        if (match === null || typeof match !== "object" || Array.isArray(match)) {
            throw new ConfigError(`${source}: ${where}.match must be an object`);
        }
        const matchRecord = match;
        const compiled = {};
        for (const key of ["title", "body"]) {
            const pattern = matchRecord[key];
            if (pattern === undefined)
                continue;
            const text = readString(pattern, `${where}.match.${key}`, source);
            try {
                new RegExp(text, "i");
            }
            catch {
                throw new ConfigError(`${source}: ${where}.match.${key} is not a valid regular expression`);
            }
            compiled[key] = text;
        }
        for (const key of ["label", "author"]) {
            const pattern = matchRecord[key];
            if (pattern !== undefined)
                compiled[key] = readString(pattern, `${where}.match.${key}`, source);
        }
        if (Object.keys(compiled).length === 0) {
            throw new ConfigError(`${source}: ${where}.match must contain at least one condition`);
        }
        const out = { match: compiled };
        if (rule["name"] !== undefined)
            out.name = readString(rule["name"], `${where}.name`, source);
        if (rule["addLabels"] !== undefined) {
            out.addLabels = readStringArray(rule["addLabels"], `${where}.addLabels`, source);
        }
        if (rule["type"] !== undefined) {
            const type = readString(rule["type"], `${where}.type`, source);
            if (!TYPES.includes(type)) {
                throw new ConfigError(`${source}: ${where}.type must be one of ${TYPES.join(", ")}`);
            }
            out.type = type;
        }
        if (rule["priority"] !== undefined) {
            const priority = readString(rule["priority"], `${where}.priority`, source);
            if (!PRIORITIES.includes(priority)) {
                throw new ConfigError(`${source}: ${where}.priority must be one of ${PRIORITIES.join(", ")}`);
            }
            out.priority = priority;
        }
        if (!out.type && !out.priority && !out.addLabels) {
            throw new ConfigError(`${source}: ${where} has no effect — add "type", "priority" or "addLabels"`);
        }
        return out;
    });
}
export function matchesRule(rule, target) {
    const { match } = rule;
    if (match.title && !new RegExp(match.title, "i").test(target.title))
        return false;
    if (match.body && !new RegExp(match.body, "i").test(target.body))
        return false;
    if (match.label) {
        const wanted = match.label.toLowerCase();
        if (!target.labels.some((label) => label.toLowerCase() === wanted))
            return false;
    }
    if (match.author && target.author.toLowerCase() !== match.author.toLowerCase())
        return false;
    return true;
}
function readNumber(value, fallback, key, source, min) {
    if (value === undefined)
        return fallback;
    if (typeof value !== "number" || !Number.isFinite(value) || value < min) {
        throw new ConfigError(`${source}: "${key}" must be a number >= ${min}`);
    }
    return value;
}
function readScore(value, fallback, key, source) {
    if (value === undefined)
        return fallback;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1) {
        throw new ConfigError(`${source}: "${key}" must be a number between 0 and 1`);
    }
    return value;
}
function readString(value, key, source) {
    if (typeof value !== "string" || value.trim() === "") {
        throw new ConfigError(`${source}: "${key}" must be a non-empty string`);
    }
    return value;
}
function readStringArray(value, key, source) {
    if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string")) {
        throw new ConfigError(`${source}: "${key}" must be an array of strings`);
    }
    return value;
}
