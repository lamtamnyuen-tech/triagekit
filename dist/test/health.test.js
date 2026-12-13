import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { analyzeHealth, isCovered, parseCodeowners, renderHealthMarkdown, } from "../src/health.js";
import { globToRegExp } from "../src/util.js";
function scratchRepo(files) {
    const root = mkdtempSync(join(tmpdir(), "triagekit-health-"));
    for (const [path, content] of Object.entries(files)) {
        const target = join(root, path);
        mkdirSync(join(target, ".."), { recursive: true });
        writeFileSync(target, content, "utf8");
    }
    return root;
}
test("globToRegExp handles directory and wildcard patterns", () => {
    assert.equal(globToRegExp("src/").test("src/index.ts"), true);
    assert.equal(globToRegExp("src/").test("test/index.ts"), false);
    assert.equal(globToRegExp("*.md").test("docs/guide.md"), true);
    assert.equal(globToRegExp("/docs/**").test("docs/nested/deep.md"), true);
    assert.equal(globToRegExp("src/*.ts").test("src/nested/deep.ts"), false);
});
test("parseCodeowners reports owner-less rules as warnings", () => {
    const { rules, warnings } = parseCodeowners(["# comment", "/src @alice @bob", "*.md", ""].join("\n"));
    assert.equal(rules.length, 2);
    assert.deepEqual(rules[0]?.owners, ["@alice", "@bob"]);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0] ?? "", /has no owner/);
});
test("isCovered ignores rules without owners", () => {
    const { rules } = parseCodeowners(["src/", "lib/ @carol"].join("\n"));
    assert.equal(isCovered(rules, "lib"), true);
    assert.equal(isCovered(rules, "src"), false);
});
test("analyzeHealth scores a complete repository as A", () => {
    const root = scratchRepo({
        LICENSE: "MIT",
        "README.md": "# demo",
        "CONTRIBUTING.md": "how to help",
        "CODE_OF_CONDUCT.md": "be kind",
        "SECURITY.md": "mail us",
        "CHANGELOG.md": "# changelog",
        "package.json": JSON.stringify({ scripts: { test: "node --test" } }),
        ".github/workflows/ci.yml": "on: push",
        ".github/ISSUE_TEMPLATE/bug.yml": "name: bug",
        ".github/pull_request_template.md": "checklist",
        ".github/dependabot.yml": "version: 2",
        "CODEOWNERS": "src/ @alice",
        "src/index.ts": "export const x = 1;",
    });
    try {
        const report = analyzeHealth(root);
        assert.equal(report.score, 100);
        assert.equal(report.grade, "A");
        assert.equal(report.checks.every((check) => check.status === "pass"), true);
    }
    finally {
        rmSync(root, { recursive: true, force: true });
    }
});
test("analyzeHealth reports missing scaffolding", () => {
    const root = scratchRepo({ "src/index.ts": "export const x = 1;" });
    try {
        const report = analyzeHealth(root);
        const byId = new Map(report.checks.map((check) => [check.id, check]));
        assert.equal(byId.get("license")?.status, "fail");
        assert.equal(byId.get("ci")?.status, "fail");
        assert.equal(byId.get("codeowners")?.status, "fail");
        assert.equal(byId.get("contributing")?.status, "warn");
        assert.ok(report.score < 55);
        assert.equal(report.grade, "D");
    }
    finally {
        rmSync(root, { recursive: true, force: true });
    }
});
test("analyzeHealth points at uncovered directories", () => {
    const root = scratchRepo({
        LICENSE: "MIT",
        "CODEOWNERS": "src/ @alice",
        "src/index.ts": "1",
        "packages/core/index.ts": "2",
    });
    try {
        const report = analyzeHealth(root);
        const codeowners = report.checks.find((check) => check.id === "codeowners");
        assert.equal(codeowners?.status, "warn");
        assert.match(codeowners?.detail ?? "", /packages/);
    }
    finally {
        rmSync(root, { recursive: true, force: true });
    }
});
test("renderHealthMarkdown lists every check and the fixes", () => {
    const root = scratchRepo({ "README.md": "# demo" });
    try {
        const markdown = renderHealthMarkdown(analyzeHealth(root));
        assert.match(markdown, /# Repository health/);
        assert.match(markdown, /\| License \|/);
        assert.match(markdown, /## How to fix/);
    }
    finally {
        rmSync(root, { recursive: true, force: true });
    }
});
