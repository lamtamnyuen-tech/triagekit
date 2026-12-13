import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { DEFAULT_CONFIG } from "../src/config.js";
import { parseQueue } from "../src/input.js";
import { analyzeQueue } from "../src/triage.js";
import { duplicateCommand, renderMarkdown, renderTerminal, triageCommand } from "../src/digest.js";
import { formatTable, visualWidth } from "../src/table.js";
const examplesPath = fileURLToPath(new URL("../../examples/issues.json", import.meta.url));
const report = analyzeQueue(parseQueue(readFileSync(examplesPath, "utf8")), structuredClone(DEFAULT_CONFIG), new Date("2026-12-14T00:00:00Z"));
test("renderMarkdown contains the sections a maintainer needs", () => {
    const markdown = renderMarkdown(report, { repo: "acme/tool" });
    assert.match(markdown, /^# Maintainer digest/m);
    assert.match(markdown, /## Needs attention now/);
    assert.match(markdown, /## Stale/);
    assert.match(markdown, /## Duplicate clusters/);
    assert.match(markdown, /generated 2026-12-14/);
    assert.match(markdown, /gh issue edit 402 -R acme\/tool/);
    assert.match(markdown, /gh issue close 431/);
});
test("renderMarkdown escapes pipes in titles", () => {
    const risky = analyzeQueue([
        {
            number: 1,
            title: "crash | freeze on start",
            body: "it crashes",
            state: "OPEN",
            kind: "issue",
            labels: [],
            author: "a",
            createdAt: "2026-12-13T00:00:00Z",
            updatedAt: "2026-12-13T00:00:00Z",
            comments: 0,
            reactions: 0,
        },
    ], structuredClone(DEFAULT_CONFIG), new Date("2026-12-14T00:00:00Z"));
    const markdown = renderMarkdown(risky);
    assert.match(markdown, /crash \\\| freeze/);
});
test("renderMarkdown handles an empty queue", () => {
    const empty = analyzeQueue([], structuredClone(DEFAULT_CONFIG), new Date("2026-12-14T00:00:00Z"));
    const markdown = renderMarkdown(empty);
    assert.match(markdown, /0 open item/);
});
test("renderTerminal prints a summary without ANSI codes when colour is off", () => {
    const output = renderTerminal(report, { color: false });
    assert.match(output, /triagekit/);
    assert.match(output, /Needs attention/);
    assert.ok(!output.includes("\u001b["), "no escape sequences");
});
test("triageCommand builds a gh edit command", () => {
    const item = report.items.find((entry) => entry.number === 412);
    assert.ok(item);
    assert.equal(triageCommand(item, "acme/tool"), 'gh issue edit 412 -R acme/tool --add-label "type:bug" --add-label "priority:P1"');
});
test("duplicateCommand uses gh pr close for pull requests", () => {
    const pr = {
        ...report.items[0],
        kind: "pr",
        number: 7,
        duplicateOf: 5,
    };
    assert.match(duplicateCommand(pr), /^gh pr close 7/);
});
test("formatTable pads columns and counts CJK width as two", () => {
    assert.equal(visualWidth("中文"), 4);
    const lines = formatTable(["A", "B"], [["x", "中文"]]);
    assert.equal(lines.length, 3);
    assert.ok((lines[0] ?? "").startsWith("| A"));
    assert.match(lines[2] ?? "", /\| x \| 中文 \|/);
});
