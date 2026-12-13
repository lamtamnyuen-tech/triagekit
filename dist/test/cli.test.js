import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const cli = fileURLToPath(new URL("../src/cli.js", import.meta.url));
const workspace = fileURLToPath(new URL("../../", import.meta.url));
const examples = join(workspace, "examples", "issues.json");
function run(args, cwd = workspace) {
    const result = spawnSync(process.execPath, [cli, ...args], {
        cwd,
        encoding: "utf8",
        env: { ...process.env, NO_COLOR: "1" },
    });
    return { status: result.status, stdout: result.stdout ?? "", stderr: result.stderr ?? "" };
}
test("--version prints the package version", () => {
    const output = run(["--version"]);
    assert.equal(output.status, 0);
    assert.match(output.stdout, /^triagekit \d+\.\d+\.\d+/);
});
test("help is printed when no command is given", () => {
    const output = run([]);
    assert.equal(output.status, 0);
    assert.match(output.stdout, /Usage/);
    assert.match(output.stdout, /triage/);
});
test("unknown commands exit with a usage error", () => {
    const output = run(["nope"]);
    assert.equal(output.status, 2);
    assert.match(output.stderr, /Unknown command/);
});
test("triage prints a digest and writes json", () => {
    const dir = mkdtempSync(join(tmpdir(), "triagekit-cli-"));
    const jsonPath = join(dir, "report.json");
    try {
        const output = run(["triage", "--input", examples, "--now", "2026-12-14", "--json", jsonPath]);
        assert.equal(output.status, 0);
        assert.match(output.stdout, /Needs attention/);
        assert.ok(existsSync(jsonPath));
        const report = JSON.parse(readFileSync(jsonPath, "utf8"));
        assert.equal(report.summary.total, 10);
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
});
test("triage --fail-on returns exit code 3 when the gate matches", () => {
    const output = run(["triage", "--input", examples, "--now", "2026-12-14", "--fail-on", "stale"]);
    assert.equal(output.status, 3);
    assert.match(output.stderr, /Gate "stale" matched 3 item/);
});
test("triage accepts stdin input", () => {
    const result = spawnSync(process.execPath, [cli, "triage", "--input", "-", "--now", "2026-12-14"], {
        cwd: workspace,
        encoding: "utf8",
        env: { ...process.env, NO_COLOR: "1" },
        input: readFileSync(examples, "utf8"),
    });
    assert.equal(result.status, 0);
    assert.match(result.stdout ?? "", /triagekit/);
});
test("triage without --input explains the export command", () => {
    const output = run(["triage"]);
    assert.equal(output.status, 2);
    assert.match(output.stderr, /--input is required/);
});
test("triage reports invalid json clearly", () => {
    const dir = mkdtempSync(join(tmpdir(), "triagekit-cli-"));
    const bad = join(dir, "bad.json");
    writeFileSync(bad, "{ not json", "utf8");
    try {
        const output = run(["triage", "--input", bad]);
        assert.equal(output.status, 1);
        assert.match(output.stderr, /not valid JSON/);
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
});
test("triage points at the export command when the file is missing", () => {
    const output = run(["triage", "--input", "/nope/missing.json"]);
    assert.equal(output.status, 1);
    assert.match(output.stderr, /gh issue list/);
});
test("health audits the current repository", () => {
    const output = run(["health", "--path", workspace]);
    assert.equal(output.status, 0);
    assert.match(output.stdout, /repository health/);
    assert.match(output.stdout, /License/);
});
test("health --fail-under gates on the score", () => {
    const output = run(["health", "--path", workspace, "--fail-under", "101"]);
    assert.equal(output.status, 3);
});
test("init writes a starter config in the working directory", () => {
    const dir = mkdtempSync(join(tmpdir(), "triagekit-init-"));
    try {
        const output = run(["init"], dir);
        assert.equal(output.status, 0);
        const configPath = join(dir, "triagekit.config.json");
        assert.ok(existsSync(configPath));
        const config = JSON.parse(readFileSync(configPath, "utf8"));
        assert.ok(Array.isArray(config.rules));
        const again = run(["init"], dir);
        assert.equal(again.status, 1);
        assert.match(again.stderr, /already exists/);
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
});
test("release-notes renders markdown for the current repository", () => {
    const output = run(["release-notes", "--version", "v0.1.0", "--date", "2026-12-14"]);
    assert.equal(output.status, 0);
    assert.match(output.stdout, /## v0\.1\.0 \(2026-12-14\)/);
});
