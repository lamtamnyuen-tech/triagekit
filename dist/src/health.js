import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { globToRegExp } from "./util.js";
const IGNORED_DIRS = new Set([
    "node_modules", ".git", "dist", ".next", "out", "build", "coverage",
    ".venv", "venv", "__pycache__", ".cache", "vendor", "target",
]);
const SOURCE_HINTS = ["src", "lib", "app", "packages", "cmd", "internal", "pkg", "internal"];
/** Parses a CODEOWNERS file. Malformed lines are reported back to the caller. */
export function parseCodeowners(content) {
    const rules = [];
    const warnings = [];
    content.split(/\r?\n/).forEach((rawLine, index) => {
        const line = rawLine.replace(/#.*$/, "").trim();
        if (line === "")
            return;
        const parts = line.split(/\s+/);
        const pattern = parts[0];
        const owners = parts.slice(1);
        if (!pattern) {
            warnings.push(`line ${index + 1}: missing pattern`);
            return;
        }
        if (owners.length === 0) {
            warnings.push(`line ${index + 1}: "${pattern}" has no owner`);
        }
        rules.push({ pattern, owners, matcher: globToRegExp(pattern) });
    });
    return { rules, warnings };
}
export function findCodeownersFile(root) {
    for (const candidate of [".github/CODEOWNERS", "CODEOWNERS", "docs/CODEOWNERS"]) {
        const path = join(root, candidate);
        if (existsSync(path))
            return path;
    }
    return null;
}
/** A directory is covered when at least one CODEOWNERS rule with owners matches it. */
export function isCovered(rules, target) {
    const normalized = target.split(sep).join("/").replace(/^\.\//, "");
    return rules.some((rule) => rule.owners.length > 0 &&
        (rule.matcher.test(normalized) ||
            rule.matcher.test(`${normalized}/`) ||
            rule.matcher.test(`${normalized}/index.ts`)));
}
export function analyzeHealth(root = process.cwd()) {
    const checks = [];
    const has = (path) => existsSync(join(root, path));
    const findPrefix = (prefix) => {
        try {
            const entry = readdirSync(root).find((name) => name.toLowerCase().startsWith(prefix));
            return entry ?? null;
        }
        catch {
            return null;
        }
    };
    const license = findPrefix("license") ?? findPrefix("copying");
    checks.push({
        id: "license",
        title: "License",
        status: license ? "pass" : "fail",
        detail: license ? license : "no LICENSE file — downstream users cannot legally adopt the project",
        hint: "Add an OSI-approved license (MIT or Apache-2.0 are the common defaults).",
    });
    const readme = findPrefix("readme");
    checks.push({
        id: "readme",
        title: "README",
        status: readme ? "pass" : "fail",
        detail: readme ?? "no README",
        hint: "Explain in one paragraph what the project does and how to try it.",
    });
    const contributing = has("CONTRIBUTING.md") || has(".github/CONTRIBUTING.md");
    checks.push({
        id: "contributing",
        title: "Contributing guide",
        status: contributing ? "pass" : "warn",
        detail: contributing ? "CONTRIBUTING.md" : "missing — first-time contributors have to guess",
        hint: "Describe setup, test command and the review expectations.",
    });
    const conduct = has("CODE_OF_CONDUCT.md") || has(".github/CODE_OF_CONDUCT.md");
    checks.push({
        id: "code-of-conduct",
        title: "Code of conduct",
        status: conduct ? "pass" : "warn",
        detail: conduct ? "CODE_OF_CONDUCT.md" : "missing",
        hint: "Adopting the Contributor Covenant is a five minute change.",
    });
    const security = has("SECURITY.md") || has(".github/SECURITY.md");
    checks.push({
        id: "security-policy",
        title: "Security policy",
        status: security ? "pass" : "warn",
        detail: security ? "SECURITY.md" : "missing — reporters do not know how to disclose privately",
        hint: "Add a private disclosure address and a response timeline.",
    });
    const workflows = listFiles(join(root, ".github", "workflows")).filter((name) => /\.ya?ml$/.test(name));
    checks.push({
        id: "ci",
        title: "Continuous integration",
        status: workflows.length > 0 ? "pass" : "fail",
        detail: workflows.length > 0 ? `.github/workflows/${workflows.join(", ")}` : "no workflow files",
        hint: "At minimum run tests on pull requests.",
    });
    const templates = listFiles(join(root, ".github", "ISSUE_TEMPLATE")).filter((name) => /\.(md|ya?ml)$/.test(name));
    const hasPrTemplate = has(".github/pull_request_template.md") || has(".github/PULL_REQUEST_TEMPLATE.md");
    checks.push({
        id: "templates",
        title: "Issue and PR templates",
        status: templates.length > 0 && hasPrTemplate ? "pass" : templates.length > 0 || hasPrTemplate ? "warn" : "fail",
        detail: templates.length > 0
            ? `${templates.length} issue template(s)${hasPrTemplate ? " + PR template" : ", no PR template"}`
            : "none",
        hint: "Templates are the cheapest way to get reproducible bug reports.",
    });
    const codeownersPath = findCodeownersFile(root);
    const sourceDirs = listSourceDirs(root);
    if (!codeownersPath) {
        checks.push({
            id: "codeowners",
            title: "CODEOWNERS",
            status: sourceDirs.length === 0 ? "warn" : "fail",
            detail: "no CODEOWNERS file",
            hint: "Route review requests automatically so nothing silently rots.",
        });
    }
    else {
        const parsed = parseCodeowners(readFileSync(codeownersPath, "utf8"));
        const uncovered = sourceDirs.filter((dir) => !isCovered(parsed.rules, dir));
        checks.push({
            id: "codeowners",
            title: "CODEOWNERS",
            status: uncovered.length === 0 ? "pass" : "warn",
            detail: uncovered.length === 0
                ? `${parsed.rules.length} rule(s) cover every source directory`
                : `no owner for: ${uncovered.join(", ")}`,
            hint: parsed.warnings.length > 0 ? parsed.warnings.slice(0, 2).join("; ") : undefined,
        });
    }
    const testScript = readTestScript(root);
    const testDirs = ["test", "tests", "__tests__", "spec"].filter((dir) => existsSync(join(root, dir)));
    checks.push({
        id: "tests",
        title: "Tests",
        status: testScript || testDirs.length > 0 ? "pass" : "fail",
        detail: testScript
            ? `npm test → ${testScript}`
            : testDirs.length > 0
                ? `test directory: ${testDirs.join(", ")}`
                : "no test command and no test directory",
        hint: "Even a handful of regression tests protects the next release.",
    });
    const changelog = findPrefix("changelog") ?? findPrefix("history") ?? findPrefix("news");
    checks.push({
        id: "changelog",
        title: "Changelog",
        status: changelog ? "pass" : "warn",
        detail: changelog ?? "missing — users have no upgrade path",
        hint: "`triagekit release-notes --from <last tag>` can generate it.",
    });
    const automation = has(".github/dependabot.yml") || has(".github/dependabot.yaml") || has("renovate.json");
    checks.push({
        id: "dependency-automation",
        title: "Dependency updates",
        status: automation ? "pass" : "warn",
        detail: automation ? "automated dependency updates configured" : "no dependabot or renovate config",
        hint: "Pin the update cadence instead of reacting to CVEs manually.",
    });
    const weights = { pass: 1, warn: 0.5, fail: 0 };
    const score = Math.round((checks.reduce((total, check) => total + weights[check.status], 0) / checks.length) * 100);
    const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "D";
    return { root: relative(process.cwd(), root) || ".", score, grade, checks };
}
function readTestScript(root) {
    const path = join(root, "package.json");
    if (!existsSync(path))
        return null;
    try {
        const pkg = JSON.parse(readFileSync(path, "utf8"));
        const script = pkg.scripts?.["test"];
        if (!script || /no test specified/i.test(script))
            return null;
        return script;
    }
    catch {
        return null;
    }
}
function listFiles(dir) {
    try {
        return readdirSync(dir).filter((name) => statSync(join(dir, name)).isFile());
    }
    catch {
        return [];
    }
}
/** Top-level directories that hold code, ignoring tooling and build output. */
export function listSourceDirs(root) {
    try {
        const entries = readdirSync(root, { withFileTypes: true });
        return entries
            .filter((entry) => entry.isDirectory())
            .map((entry) => entry.name)
            .filter((name) => !name.startsWith(".") && !IGNORED_DIRS.has(name))
            .filter((name) => name !== "public" && name !== "docs" && name !== "examples")
            .filter((name) => SOURCE_HINTS.includes(name) || hasSourceFiles(join(root, name)));
    }
    catch {
        return [];
    }
}
function hasSourceFiles(dir, depth = 0) {
    if (depth > 2)
        return false;
    try {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
            if (entry.isFile())
                return true;
            if (entry.isDirectory() && !IGNORED_DIRS.has(entry.name)) {
                if (hasSourceFiles(join(dir, entry.name), depth + 1))
                    return true;
            }
        }
    }
    catch {
        return false;
    }
    return false;
}
export function renderHealthMarkdown(report) {
    const lines = [];
    lines.push("# Repository health", "");
    lines.push(`_Score ${report.score}/100 · grade ${report.grade} · ${report.checks.length} checks_`, "");
    lines.push("| Check | Status | Detail |", "| --- | --- | --- |");
    for (const check of report.checks) {
        const icon = check.status === "pass" ? "✅" : check.status === "warn" ? "⚠️" : "❌";
        lines.push(`| ${check.title} | ${icon} ${check.status} | ${check.detail.replace(/\|/g, "\\|")} |`);
    }
    const failing = report.checks.filter((check) => check.status !== "pass");
    if (failing.length > 0) {
        lines.push("", "## How to fix", "");
        for (const check of failing) {
            if (check.hint)
                lines.push(`- **${check.title}** — ${check.hint}`);
        }
    }
    lines.push("");
    return lines.join("\n");
}
