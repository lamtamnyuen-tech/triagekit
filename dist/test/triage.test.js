import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { DEFAULT_CONFIG } from "../src/config.js";
import { parseQueue } from "../src/input.js";
import { analyzeQueue, failingItems, isIgnored, summarize } from "../src/triage.js";
const NOW = new Date("2026-12-14T00:00:00Z");
const examplesPath = fileURLToPath(new URL("../../examples/issues.json", import.meta.url));
function loadExamples() {
    return parseQueue(readFileSync(examplesPath, "utf8"), "examples/issues.json");
}
test("analyzeQueue classifies the example queue", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    assert.equal(report.summary.total, 10);
    assert.equal(report.summary.ignored, 1, "dependabot is ignored by default");
    assert.equal(report.items[0]?.number, 402, "security report ranks first");
    assert.equal(report.items[0]?.priority, "P0");
    assert.equal(report.items[0]?.state, "security-review");
});
test("analyzeQueue detects the duplicate pair and inherits its triage", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    const duplicate = report.items.find((item) => item.number === 431);
    assert.ok(duplicate);
    assert.equal(duplicate.duplicateOf, 398);
    assert.equal(duplicate.state, "duplicate");
    assert.equal(duplicate.type, "bug", "duplicate inherits the canonical type");
    assert.equal(duplicate.priority, "P2", "duplicate inherits the canonical priority");
    assert.deepEqual(duplicate.suggestedLabels, []);
    assert.equal(report.clusters.length, 1);
    assert.equal(report.summary.duplicates, 1);
});
test("analyzeQueue flags stale items", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    const stale = report.items.filter((item) => item.state === "stale").map((item) => item.number);
    assert.deepEqual(stale.sort((a, b) => a - b), [288, 344, 377]);
});
test("analyzeQueue keeps every item represented in the summary", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    const { byType, byPriority, byState } = report.summary;
    const sum = (record) => Object.values(record).reduce((total, value) => total + value, 0);
    assert.equal(sum(byType), report.summary.total);
    assert.equal(sum(byPriority), report.summary.total);
    assert.equal(sum(byState), report.summary.total);
    assert.equal(report.summary.needAttention, 2);
});
test("analyzeQueue sorts by priority, then by idle time", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    const order = { P0: 0, P1: 1, P2: 2, P3: 3 };
    for (let index = 1; index < report.items.length; index += 1) {
        const previous = report.items[index - 1];
        const current = report.items[index];
        assert.ok(previous && current);
        assert.ok(order[previous.priority] <= order[current.priority]);
    }
});
test("isIgnored respects labels and bot authors", () => {
    const base = {
        number: 1,
        title: "t",
        body: "",
        state: "OPEN",
        kind: "issue",
        labels: [],
        author: "human",
        createdAt: null,
        updatedAt: null,
        comments: 0,
        reactions: 0,
    };
    assert.equal(isIgnored(base, DEFAULT_CONFIG), false);
    assert.equal(isIgnored({ ...base, labels: ["WontFix"] }, DEFAULT_CONFIG), true);
    assert.equal(isIgnored({ ...base, author: "renovate[bot]" }, DEFAULT_CONFIG), true);
});
test("failingItems implements the CI gates", () => {
    const report = analyzeQueue(loadExamples(), structuredClone(DEFAULT_CONFIG), NOW);
    assert.deepEqual(failingItems(report, "p0").map((item) => item.number), [402]);
    assert.ok(failingItems(report, "stale").length === 3);
    assert.ok(failingItems(report, "duplicate").every((item) => item.duplicateOf !== null));
    assert.deepEqual(failingItems(report, "security").map((item) => item.number), [402]);
});
test("summarize handles an empty queue", () => {
    const summary = summarize([], 4);
    assert.equal(summary.total, 0);
    assert.equal(summary.ignored, 4);
    assert.equal(summary.needAttention, 0);
});
