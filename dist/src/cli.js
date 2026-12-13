#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CONFIG_FILE, ConfigError, findConfigFile, loadConfig } from "./config.js";
import { InputError, parseQueue, readQueueInput } from "./input.js";
import { renderMarkdown, renderTerminal } from "./digest.js";
import { analyzeQueue, failingItems, parseGate } from "./triage.js";
import { analyzeHealth, renderHealthMarkdown } from "./health.js";
import { GitError, buildReleaseNotes, collectCommits, latestTag, prependToChangelog, renderReleaseNotes, } from "./release-notes.js";
import { isInteractive, makePainter } from "./util.js";
const EXIT_OK = 0;
const EXIT_ERROR = 1;
const EXIT_USAGE = 2;
const EXIT_GATE = 3;
const HELP = `triagekit — turn a messy maintainer queue into a decision list

Usage
  triagekit <command> [options]

Commands
  triage          Classify, dedupe and summarise an exported issue/PR queue
  release-notes   Generate release notes from Conventional Commits
  health          Audit repository maintenance hygiene
  init            Write a starter ${CONFIG_FILE}
  help            Show this help, or help for one command

Common options
  --config <path>   Config file (default: ./${CONFIG_FILE} when present)
  --no-color        Disable ANSI colours
  -h, --help        Show help
  -v, --version     Print the version

Examples
  gh issue list --state open --limit 500 \\
    --json number,title,body,labels,author,createdAt,updatedAt,comments > issues.json
  triagekit triage --input issues.json --md digest.md
  triagekit release-notes --from v1.2.0 --version v1.3.0
  triagekit health
`;
const COMMAND_HELP = {
    triage: `triage — classify, dedupe and summarise a queue export

Usage
  triagekit triage --input <file|-> [options]

Options
  --input <file|->   JSON from gh issue list / gh pr list ("-" reads stdin)
  --md <file>        Write the Markdown digest to a file
  --json <file>      Write the machine readable report to a file
  --limit <n>        Rows per section in the digest (default 20)
  --now <iso date>   Evaluate age/staleness against this date
  --repo <owner/name> Add -R to the suggested gh commands
  --fail-on <gate>   Exit 3 when the gate matches: p0, p1, security, duplicate, stale

Exit codes
  0 ok · 1 runtime error · 2 usage error · 3 gate matched
`,
    "release-notes": `release-notes — build notes from Conventional Commits

Usage
  triagekit release-notes [options]

Options
  --from <rev>        Start revision (default: latest tag, falls back to first commit)
  --to <rev>          End revision (default: HEAD)
  --version <label>   Version heading, e.g. v1.3.0
  --date <YYYY-MM-DD> Date shown in the heading (default: today)
  --repo-url <url>    Add commit links, e.g. https://github.com/owner/repo
  --json <file>       Write notes as JSON
  --write <file>      Prepend the notes to a changelog file
`,
    health: `health — audit the repository for maintainer hygiene

Usage
  triagekit health [options]

Options
  --path <dir>    Repository root (default: current directory)
  --md <file>     Write the report as Markdown
  --json <file>   Write the report as JSON
  --fail-under <n> Exit 3 when the score is below n
`,
    init: `init — write a starter config

Usage
  triagekit init [--force]
`,
};
export function main(argv) {
    let parsed;
    try {
        parsed = parseArgs(argv);
    }
    catch (error) {
        return fail(error);
    }
    const wantsHelp = parsed.flags["help"] === true || parsed.command === "help";
    if (parsed.flags["version"] === true) {
        process.stdout.write(`${readVersion()}\n`);
        return EXIT_OK;
    }
    if (parsed.command === "") {
        process.stdout.write(HELP);
        return argv.length > 0 && wantsHelp === false ? EXIT_USAGE : EXIT_OK;
    }
    if (wantsHelp) {
        const target = parsed.positionals[0] ?? parsed.command;
        process.stdout.write(COMMAND_HELP[target] ?? HELP);
        return EXIT_OK;
    }
    try {
        switch (parsed.command) {
            case "triage":
                return commandTriage(parsed.flags);
            case "release-notes":
                return commandReleaseNotes(parsed.flags);
            case "health":
                return commandHealth(parsed.flags);
            case "init":
                return commandInit(parsed.flags);
            default:
                process.stderr.write(`Unknown command: ${parsed.command}\n\n${HELP}`);
                return EXIT_USAGE;
        }
    }
    catch (error) {
        return fail(error);
    }
}
function commandTriage(flags) {
    const input = stringFlag(flags, "input");
    if (!input) {
        process.stderr.write("triage: --input is required (use - for stdin)\n");
        return EXIT_USAGE;
    }
    const config = loadConfig(configPath(flags));
    const now = flags["now"] ? parseNow(stringFlag(flags, "now")) : new Date();
    const items = parseQueue(readQueueInput(input), input);
    const report = analyzeQueue(items, config, now);
    const mdPath = stringFlag(flags, "md");
    const jsonPath = stringFlag(flags, "json");
    const limit = numberFlag(flags, "limit", 20);
    const repo = stringFlag(flags, "repo");
    if (mdPath) {
        writeFile(mdPath, withTrailingNewline(renderMarkdown(report, { repo, limit })));
    }
    if (jsonPath) {
        writeFile(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
    }
    const seen = report.summary.total + report.summary.ignored;
    if (seen > 0) {
        process.stdout.write(renderTerminal(report, { limit: 8, color: colorEnabled(flags) }));
        const targets = [mdPath && `digest → ${mdPath}`, jsonPath && `json → ${jsonPath}`]
            .filter(Boolean)
            .join(" · ");
        if (targets)
            process.stdout.write(`  ${targets}\n\n`);
    }
    const gateValue = stringFlag(flags, "fail-on");
    if (gateValue) {
        const gate = parseGate(gateValue);
        if (!gate) {
            process.stderr.write(`triage: --fail-on must be one of p0, p1, security, duplicate, stale\n`);
            return EXIT_USAGE;
        }
        const failing = failingItems(report, gate);
        if (failing.length > 0) {
            process.stderr.write(`\nGate "${gate}" matched ${failing.length} item(s):\n`);
            for (const item of failing.slice(0, 20)) {
                process.stderr.write(`  #${item.number} ${item.priority} ${item.title}\n`);
            }
            return EXIT_GATE;
        }
    }
    return EXIT_OK;
}
function commandReleaseNotes(flags) {
    const to = stringFlag(flags, "to") ?? "HEAD";
    const from = stringFlag(flags, "from") ?? latestTag();
    const repoUrl = stringFlag(flags, "repo-url");
    const version = stringFlag(flags, "version");
    const dateFlag = stringFlag(flags, "date");
    const date = dateFlag ? parseNow(dateFlag) : new Date();
    const commits = collectCommits({ from, to });
    const notes = buildReleaseNotes(commits, {
        version: version ?? null,
        date,
        from: from ?? null,
        to,
        repoUrl,
    });
    const markdown = withTrailingNewline(renderReleaseNotes(notes, { repoUrl }));
    const jsonPath = stringFlag(flags, "json");
    if (jsonPath)
        writeFile(jsonPath, `${JSON.stringify(notes, null, 2)}\n`);
    const changelog = stringFlag(flags, "write");
    if (changelog) {
        prependToChangelog(changelog, markdown);
        process.stdout.write(`release-notes → ${changelog}\n\n`);
    }
    else {
        process.stdout.write(markdown);
    }
    if (notes.total === 0) {
        process.stderr.write("release-notes: no commits found in the selected range\n");
    }
    if (notes.omitted > 0) {
        process.stderr.write(`release-notes: ${notes.omitted} non-conventional commit(s) omitted (try "other")\n`);
    }
    return EXIT_OK;
}
function commandHealth(flags) {
    const root = resolve(stringFlag(flags, "path") ?? process.cwd());
    if (!existsSync(root)) {
        process.stderr.write(`health: path does not exist: ${root}\n`);
        return EXIT_USAGE;
    }
    const report = analyzeHealth(root);
    const mdPath = stringFlag(flags, "md");
    const jsonPath = stringFlag(flags, "json");
    if (mdPath)
        writeFile(mdPath, withTrailingNewline(renderHealthMarkdown(report)));
    if (jsonPath)
        writeFile(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
    const paint = makePainter(colorEnabled(flags));
    const weight = { pass: "green", warn: "yellow", fail: "red" };
    process.stdout.write(`\n  ${paint("repository health", "bold", "cyan")} · ${paint(`${report.score}/100`, report.score >= 75 ? "green" : "yellow")} · grade ${report.grade}\n\n`);
    for (const check of report.checks) {
        const color = weight[check.status];
        const label = paint(check.status.toUpperCase().padEnd(4), color);
        process.stdout.write(`  ${label} ${check.title} — ${check.detail}\n`);
    }
    const failing = report.checks.filter((check) => check.status !== "pass");
    if (failing.length > 0) {
        process.stdout.write(`\n  ${paint("next:", "bold")}\n`);
        for (const check of failing.slice(0, 5)) {
            if (check.hint)
                process.stdout.write(`   · ${check.title}: ${check.hint}\n`);
        }
    }
    process.stdout.write("\n");
    const threshold = flags["fail-under"];
    if (typeof threshold === "string") {
        const value = Number(threshold);
        if (!Number.isFinite(value)) {
            process.stderr.write("health: --fail-under must be a number\n");
            return EXIT_USAGE;
        }
        if (report.score < value)
            return EXIT_GATE;
    }
    return EXIT_OK;
}
function commandInit(flags) {
    const path = resolve(stringFlag(flags, "path") ?? CONFIG_FILE);
    if (existsSync(path) && flags["force"] !== true) {
        process.stderr.write(`${path} already exists (use --force to overwrite)\n`);
        return EXIT_ERROR;
    }
    writeFile(path, `${JSON.stringify(STARTER_CONFIG, null, 2)}\n`);
    process.stdout.write(`Wrote ${path}\n\nNext:\n  triagekit triage --input issues.json\n`);
    return EXIT_OK;
}
const STARTER_CONFIG = {
    staleDays: 30,
    needsInfoDays: 7,
    duplicateThreshold: 0.5,
    relatedThreshold: 0.35,
    prefix: { type: "type:", priority: "priority:" },
    ignore: {
        labels: ["wontfix", "duplicate", "invalid", "stale"],
        authors: ["dependabot[bot]", "renovate[bot]", "github-actions[bot]"],
    },
    rules: [
        {
            name: "Windows area",
            match: { title: "windows|\\bwin32\\b" },
            addLabels: ["area:windows"],
        },
        {
            name: "Packaging bug",
            match: { title: "install|npm|pip|brew", label: "bug" },
            addLabels: ["area:packaging"],
        },
    ],
};
function parseArgs(argv) {
    const flags = {};
    const positionals = [];
    let command = "";
    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === "-h") {
            flags["help"] = true;
            continue;
        }
        if (arg === "-v") {
            flags["version"] = true;
            continue;
        }
        if (arg.startsWith("--")) {
            const equals = arg.indexOf("=");
            if (equals !== -1) {
                flags[arg.slice(2, equals)] = arg.slice(equals + 1);
                continue;
            }
            const name = arg.slice(2);
            const next = argv[index + 1];
            // "-" means stdin, so it is a value rather than the start of a flag.
            if (next !== undefined && (!next.startsWith("-") || next === "-")) {
                flags[name] = next;
                index += 1;
            }
            else {
                flags[name] = true;
            }
            continue;
        }
        if (command === "")
            command = arg;
        else
            positionals.push(arg);
    }
    return { command, positionals, flags };
}
function configPath(flags) {
    const explicit = stringFlag(flags, "config");
    if (explicit) {
        const path = resolve(explicit);
        if (!existsSync(path))
            throw new ConfigError(`Config file not found: ${path}`);
        return path;
    }
    return findConfigFile();
}
function stringFlag(flags, name) {
    const value = flags[name];
    return typeof value === "string" ? value : undefined;
}
function numberFlag(flags, name, fallback) {
    const value = stringFlag(flags, name);
    if (value === undefined)
        return fallback;
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 1) {
        throw new InputError(`--${name} must be a positive number`);
    }
    return Math.floor(parsed);
}
function parseNow(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        throw new InputError(`Invalid date: ${value} (expected ISO 8601, e.g. 2026-01-31)`);
    }
    return date;
}
function writeFile(path, content) {
    writeFileSync(resolve(path), content, "utf8");
}
function withTrailingNewline(value) {
    return value.endsWith("\n") ? value : `${value}\n`;
}
function colorEnabled(flags) {
    return flags["no-color"] !== true && isInteractive();
}
function readVersion() {
    try {
        const here = dirname(fileURLToPath(import.meta.url));
        const pkg = JSON.parse(readFileSync(resolve(here, "../../package.json"), "utf8"));
        return `triagekit ${pkg.version ?? "0.0.0"}`;
    }
    catch {
        return "triagekit (version unknown)";
    }
}
function fail(error) {
    if (error instanceof ConfigError) {
        process.stderr.write(`config error: ${error.message}\n`);
        return EXIT_ERROR;
    }
    if (error instanceof InputError) {
        process.stderr.write(`input error: ${error.message}\n`);
        return EXIT_ERROR;
    }
    if (error instanceof GitError) {
        process.stderr.write(`git error: ${error.message}\n`);
        return EXIT_ERROR;
    }
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`error: ${message}\n`);
    return EXIT_ERROR;
}
const invokedDirectly = process.argv[1] !== undefined &&
    resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invokedDirectly) {
    process.exit(main(process.argv.slice(2)));
}
