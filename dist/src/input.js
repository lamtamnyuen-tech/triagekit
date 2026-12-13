import { readFileSync } from "node:fs";
import { labelNames } from "./util.js";
export class InputError extends Error {
    constructor(message) {
        super(message);
        this.name = "InputError";
    }
}
/** Reads the queue export from a file, or from stdin when `path` is `-`. */
export function readQueueInput(path) {
    if (path === "-") {
        try {
            return readFileSync(0, "utf8");
        }
        catch (error) {
            const reason = error instanceof Error ? error.message : String(error);
            throw new InputError(`Could not read stdin (${reason})`);
        }
    }
    try {
        return readFileSync(path, "utf8");
    }
    catch {
        throw new InputError(`Cannot read ${path}\n\nExport your queue first:\n  gh issue list --state open --limit 500 --json number,title,body,labels,author,createdAt,updatedAt,comments > issues.json`);
    }
}
/**
 * Accepts the JSON shapes produced by `gh issue list`, `gh pr list`,
 * `gh api` (a bare array) and `{ "items": [...] }` wrappers.
 */
export function parseQueue(json, source = "input") {
    let parsed;
    try {
        parsed = JSON.parse(json);
    }
    catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        throw new InputError(`${source}: not valid JSON (${reason})`);
    }
    return normalizeQueue(parsed, source);
}
export function normalizeQueue(input, source = "input") {
    const list = Array.isArray(input)
        ? input
        : input !== null && typeof input === "object" && Array.isArray(input.items)
            ? (input.items)
            : null;
    if (!list) {
        throw new InputError(`${source}: expected a JSON array of issues, or an object with an "items" array`);
    }
    const seen = new Set();
    const items = [];
    list.forEach((entry, index) => {
        if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
            throw new InputError(`${source}: item ${index} is not an object`);
        }
        const raw = entry;
        const number = raw["number"];
        if (typeof number !== "number" || !Number.isFinite(number)) {
            throw new InputError(`${source}: item ${index} is missing a numeric "number" field`);
        }
        const title = raw["title"];
        if (typeof title !== "string") {
            throw new InputError(`${source}: item ${index} is missing a string "title" field`);
        }
        if (seen.has(number))
            return;
        seen.add(number);
        items.push({
            number,
            title,
            body: typeof raw["body"] === "string" ? raw["body"] : "",
            state: typeof raw["state"] === "string" ? raw["state"] : "OPEN",
            kind: raw["kind"] === "pr" || raw["kind"] === "issue"
                ? raw["kind"]
                : raw["isDraft"] !== undefined || String(raw["url"] ?? "").includes("/pull/")
                    ? "pr"
                    : "issue",
            labels: labelNames(raw["labels"]),
            author: normalizeAuthor(raw["author"] ?? raw["user"]),
            createdAt: readDate(raw["createdAt"] ?? raw["created_at"]),
            updatedAt: readDate(raw["updatedAt"] ?? raw["updated_at"]),
            comments: normalizeReactions(raw["comments"]),
            reactions: countReactions(raw["reactionGroups"] ?? raw["reactions"]),
            isDraft: raw["isDraft"] === true,
            url: typeof raw["url"] === "string" ? raw["url"] : undefined,
        });
    });
    return items.sort((a, b) => a.number - b.number);
}
function readDate(value) {
    if (typeof value !== "string")
        return null;
    return Number.isNaN(new Date(value).getTime()) ? null : value;
}
function normalizeAuthor(value) {
    if (typeof value === "string")
        return value;
    if (value !== null && typeof value === "object") {
        const login = value.login;
        if (typeof login === "string")
            return login;
    }
    return "ghost";
}
function normalizeReactions(value) {
    if (typeof value === "number" && Number.isFinite(value))
        return value;
    if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
        return Number(value);
    }
    if (Array.isArray(value))
        return value.length;
    return 0;
}
/** `gh api` exposes reactions as `[{content, users:{totalCount}}]`. */
function countReactions(value) {
    if (typeof value === "number" && Number.isFinite(value))
        return value;
    if (!Array.isArray(value))
        return 0;
    return value.reduce((total, entry) => {
        if (entry === null || typeof entry !== "object")
            return total;
        const users = entry.users;
        if (users && typeof users.totalCount === "number")
            return total + users.totalCount;
        const count = entry.count;
        return typeof count === "number" ? total + count : total;
    }, 0);
}
