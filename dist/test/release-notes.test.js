import { test } from "node:test";
import assert from "node:assert/strict";
import { buildReleaseNotes, extractIssues, parseConventionalCommit, parseGitLog, renderReleaseNotes, } from "../src/release-notes.js";
test("parseConventionalCommit understands type, scope and bang", () => {
    const parsed = parseConventionalCommit("feat(cli)!: drop node 18");
    assert.equal(parsed.type, "feat");
    assert.equal(parsed.scope, "cli");
    assert.equal(parsed.description, "drop node 18");
    assert.equal(parsed.breaking, true);
});
test("parseConventionalCommit detects BREAKING CHANGE footers", () => {
    const parsed = parseConventionalCommit("fix: rename flag", "BREAKING CHANGE: --json moved");
    assert.equal(parsed.type, "fix");
    assert.equal(parsed.breaking, true);
});
test("parseConventionalCommit treats non-conventional subjects as other", () => {
    const parsed = parseConventionalCommit("Initial import");
    assert.equal(parsed.type, "other");
    assert.equal(parsed.description, "Initial import");
});
test("parseConventionalCommit normalises unknown types to other", () => {
    assert.equal(parseConventionalCommit("wip: something").type, "other");
    assert.equal(parseConventionalCommit("CHORE: tidy").type, "chore");
});
test("extractIssues finds references and deduplicates them", () => {
    assert.deepEqual(extractIssues("fix #12 and closes #7, again #12"), [7, 12]);
    assert.deepEqual(extractIssues("no references"), []);
});
test("parseGitLog splits records and fields", () => {
    const raw = [
        "aaa111\u001faaa\u001ffeat(cli): add json (#12)\u001fdetails",
        "bbb222\u001fbbb\u001ffix: keep defaults\u001fstep 1\nstep 2",
    ].join("\u001e");
    const commits = parseGitLog(raw);
    assert.equal(commits.length, 2);
    assert.equal(commits[0]?.type, "feat");
    assert.deepEqual(commits[0]?.issues, [12]);
    assert.equal(commits[1]?.body, "step 1\nstep 2");
});
test("buildReleaseNotes groups sections in a stable order", () => {
    const commits = parseGitLog([
        "c1\u001fc1\u001fdocs: document flags\u001f",
        "c2\u001fc2\u001ffeat(api): new endpoint\u001f",
        "c3\u001fc3\u001ffix: handle empty file\u001fBREAKING CHANGE: exporter signature",
        "c4\u001fc4\u001frandom commit message\u001f",
    ].join("\u001e"));
    const notes = buildReleaseNotes(commits, { version: "v1.1.0", date: new Date("2026-12-14") });
    assert.equal(notes.total, 4);
    assert.equal(notes.omitted, 1);
    assert.equal(notes.breaking.length, 1);
    assert.deepEqual(notes.sections.map((section) => section.title), ["Features", "Bug Fixes", "Documentation"]);
    assert.equal(notes.date, "2026-12-14");
});
test("renderReleaseNotes renders headings and commit links", () => {
    const commits = parseGitLog(["c1\u001fc1\u001ffeat(api): new endpoint (#12)\u001f", "c2\u001fc2\u001ffix: handle empty file\u001f"].join("\u001e"));
    const notes = buildReleaseNotes(commits, { version: "v1.1.0", date: new Date("2026-12-14") });
    const markdown = renderReleaseNotes(notes, { repoUrl: "https://github.com/acme/tool" });
    assert.match(markdown, /## v1\.1\.0 \(2026-12-14\)/);
    assert.match(markdown, /### Features/);
    assert.match(markdown, /\*\*api:\*\* new endpoint \(#12\) \(\[c1\]\(https:\/\/github\.com\/acme\/tool\/commit\/c1\)\)/);
});
test("renderReleaseNotes falls back to an Unreleased heading", () => {
    const notes = buildReleaseNotes([], { date: new Date("2026-12-14") });
    assert.match(renderReleaseNotes(notes), /## Unreleased \(2026-12-14\)/);
    assert.equal(notes.total, 0);
});
