/** Small helpers with no external dependencies. */
const DAY_MS = 24 * 60 * 60 * 1000;
export function parseDate(value, fallback) {
    if (!value)
        return fallback;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}
export function daysBetween(from, to) {
    return Math.max(0, Math.floor((to.getTime() - from.getTime()) / DAY_MS));
}
export function isoDate(date) {
    return date.toISOString().slice(0, 10);
}
/** Normalizes the many shapes `labels` can take in exported JSON. */
export function labelNames(labels) {
    if (!labels)
        return [];
    const out = [];
    for (const label of labels) {
        const name = typeof label === "string" ? label : label?.name;
        if (typeof name === "string" && name.trim().length > 0)
            out.push(name.trim());
    }
    return [...new Set(out)];
}
export function authorLogin(author) {
    if (!author)
        return "ghost";
    if (typeof author === "string")
        return author;
    return author.login ?? "ghost";
}
export function pad(value, width) {
    if (value.length >= width)
        return value;
    return value + " ".repeat(width - value.length);
}
export function truncate(value, width) {
    const single = value.replace(/\s+/g, " ").trim();
    if (single.length <= width)
        return single;
    return `${single.slice(0, Math.max(0, width - 1))}…`;
}
/** Escapes characters that would break a Markdown table cell. */
export function mdCell(value) {
    return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}
export function percentage(part, whole) {
    if (whole <= 0)
        return 0;
    return Math.round((part / whole) * 100);
}
/** Converts a gitignore-style path pattern into a regular expression. */
export function globToRegExp(pattern) {
    let source = pattern.trim();
    if (source === "")
        return /^$/;
    const anchored = source.startsWith("/") || source.includes("/");
    source = source.replace(/^\/+/, "").replace(/\/+$/, "");
    if (pattern.endsWith("/"))
        source += "/**";
    let out = "";
    for (let i = 0; i < source.length; i += 1) {
        const char = source[i];
        if (char === "*") {
            if (source[i + 1] === "*") {
                i += 1;
                if (source[i + 1] === "/") {
                    i += 1;
                    out += "(?:[^/]+/)*";
                }
                else {
                    out += ".*";
                }
            }
            else {
                out += "[^/]*";
            }
            continue;
        }
        if (char === "?") {
            out += "[^/]";
            continue;
        }
        out += char.replace(/[.+^${}()|[\]\\]/g, "\\$&");
    }
    return new RegExp(`^${anchored ? "" : "(?:[^/]+/)*"}${out}$`);
}
const ANSI = {
    reset: "\u001b[0m",
    bold: "\u001b[1m",
    dim: "\u001b[2m",
    red: "\u001b[31m",
    green: "\u001b[32m",
    yellow: "\u001b[33m",
    blue: "\u001b[34m",
    magenta: "\u001b[35m",
    cyan: "\u001b[36m",
};
export function makePainter(enabled) {
    return (text, ...colors) => {
        if (!enabled || colors.length === 0)
            return text;
        const prefix = colors.map((color) => ANSI[color]).join("");
        return `${prefix}${text}${ANSI.reset}`;
    };
}
export function isInteractive() {
    return process.stdout.isTTY === true && process.env["NO_COLOR"] === undefined;
}
export function unique(values) {
    return [...new Set(values)];
}
