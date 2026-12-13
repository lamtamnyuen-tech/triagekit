import { test } from "node:test";
import assert from "node:assert/strict";
import { buildTriageItem, detectState, detectType, missingReportDetails, scorePriority } from "../src/classify.js";
import { DEFAULT_CONFIG } from "../src/config.js";
import { normalizeQueue } from "../src/input.js";
const NOW = new Date("2026-12-14T00:00:00Z");
function makeItem(overrides = {}) {
    return {
        number: 1,
        title: "Something is wrong",
        body: "",
        state: "OPEN",
        kind: "issue",
        labels: [],
        author: "octo",
        createdAt: "2026-12-01T00:00:00Z",
        updatedAt: "2026-12-10T00:00:00Z",
        comments: 0,
        reactions: 0,
        ...overrides,
    };
}
test("detectType prefers labels over body keywords", () => {
    const item = makeItem({ title: "Docs page crashes", labels: ["documentation"] });
    assert.equal(detectType(item).type, "docs");
    assert.match(detectType(item).reason, /label/);
});
test("detectType recognises English bug reports", () => {
    const item = makeItem({ title: "CLI crashes with a TypeError on start" });
    assert.equal(detectType(item).type, "bug");
});
test("detectType recognises Chinese bug reports", () => {
    const item = makeItem({ title: "启动时报错，程序崩溃", body: "安装后启动就报错" });
    assert.equal(detectType(item).type, "bug");
});
test("detectType recognises Chinese feature requests", () => {
    const item = makeItem({ title: "支持 bun 安装吗？", body: "能不能增加 bun 的支持" });
    assert.equal(detectType(item).type, "feature");
});
test("detectType falls back to unknown when nothing matches", () => {
    const item = makeItem({ title: "Weekly sync notes", body: "nothing to see here" });
    assert.equal(detectType(item).type, "unknown");
});
test("scorePriority puts security reports at the top", () => {
    const signal = scorePriority(makeItem({ title: "Token leaked in logs" }), "security", 3);
    assert.equal(signal.priority, "P0");
    assert.ok(signal.reasons.some((reason) => reason.includes("security")));
});
test("scorePriority escalates on demand and critical labels", () => {
    const signal = scorePriority(makeItem({ title: "Login is broken", labels: ["critical"], reactions: 25, comments: 20 }), "bug", 5);
    assert.equal(signal.priority, "P0");
    assert.ok(signal.reasons.some((reason) => reason.includes('"critical"')));
});
test("scorePriority keeps small requests at P3", () => {
    const signal = scorePriority(makeItem({ title: "Typo in docs" }), "docs", 1);
    assert.equal(signal.priority, "P3");
});
test("missingReportDetails lists what a bug report lacks", () => {
    const item = makeItem({ title: "Broken", body: "it does not work" });
    const missing = missingReportDetails(item, "bug");
    assert.ok(missing.includes("reproduction steps"));
    assert.ok(missing.includes("version/environment"));
    assert.ok(missing.includes("enough detail"));
});
test("missingReportDetails is not applied to feature requests", () => {
    assert.deepEqual(missingReportDetails(makeItem(), "feature"), []);
});
test("detectState reports security reports before anything else", () => {
    const state = detectState(makeItem(), "security", 100, DEFAULT_CONFIG);
    assert.equal(state.state, "security-review");
});
test("detectState flags stale items", () => {
    const item = makeItem({ updatedAt: "2026-09-01T00:00:00Z" });
    const state = detectState(item, "question", 104, DEFAULT_CONFIG);
    assert.equal(state.state, "stale");
    assert.match(state.reasons[0] ?? "", /104d/);
});
test("detectState keeps pinned items out of the stale bucket", () => {
    const item = makeItem({ labels: ["pinned"], updatedAt: "2026-09-01T00:00:00Z" });
    assert.notEqual(detectState(item, "question", 104, DEFAULT_CONFIG).state, "stale");
});
test("detectState reports blocked items", () => {
    const item = makeItem({ labels: ["blocked"] });
    assert.equal(detectState(item, "feature", 2, DEFAULT_CONFIG).state, "blocked");
});
test("detectState waits on the reporter for incomplete bug reports", () => {
    const item = makeItem({
        title: "Crash",
        body: "it fails",
        updatedAt: "2026-12-01T00:00:00Z",
    });
    assert.equal(detectState(item, "bug", 13, DEFAULT_CONFIG).state, "needs-info");
});
test("buildTriageItem suggests labels only once", () => {
    const item = makeItem({ labels: ["type:bug"] });
    const triaged = buildTriageItem(item, { config: DEFAULT_CONFIG, now: NOW });
    assert.ok(!triaged.suggestedLabels.includes("type:bug"));
    assert.ok(triaged.suggestedLabels.some((label) => label.startsWith("priority:")));
});
test("buildTriageItem applies config rules", () => {
    const config = structuredClone(DEFAULT_CONFIG);
    config.rules = [
        { name: "windows", match: { title: "windows" }, addLabels: ["area:windows"], priority: "P1" },
    ];
    const triaged = buildTriageItem(makeItem({ title: "Windows build fails" }), { config, now: NOW });
    assert.equal(triaged.priority, "P1");
    assert.ok(triaged.suggestedLabels.includes("area:windows"));
});
test("normalizeQueue accepts gh api shapes", () => {
    const [item] = normalizeQueue([
        {
            number: 7,
            title: "Title",
            body: null,
            labels: [{ name: "bug" }, "triage"],
            user: { login: "octocat" },
            created_at: "2026-12-01T00:00:00Z",
            reactionGroups: [{ users: { totalCount: 4 } }],
        },
    ]);
    assert.ok(item);
    assert.deepEqual(item.labels, ["bug", "triage"]);
    assert.equal(item.author, "octocat");
    assert.equal(item.reactions, 4);
});
