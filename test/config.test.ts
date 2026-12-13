import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ConfigError,
  DEFAULT_CONFIG,
  loadConfig,
  matchesRule,
  normalizeConfig,
} from "../src/config.js";

test("normalizeConfig returns defaults for an empty object", () => {
  const config = normalizeConfig({});
  assert.equal(config.staleDays, DEFAULT_CONFIG.staleDays);
  assert.equal(config.duplicateThreshold, DEFAULT_CONFIG.duplicateThreshold);
  assert.deepEqual(config.rules, []);
});

test("normalizeConfig does not mutate the shared defaults", () => {
  const config = normalizeConfig({ staleDays: 3 });
  assert.notEqual(config.ignore.labels, DEFAULT_CONFIG.ignore.labels);
  config.ignore.labels.push("custom");
  assert.ok(!DEFAULT_CONFIG.ignore.labels.includes("custom"));
});

test("normalizeConfig rejects non-numeric thresholds", () => {
  assert.throws(() => normalizeConfig({ staleDays: "30" }), ConfigError);
  assert.throws(() => normalizeConfig({ staleDays: 0 }), ConfigError);
});

test("normalizeConfig rejects a similarity threshold outside 0..1", () => {
  assert.throws(() => normalizeConfig({ duplicateThreshold: 1.4 }), ConfigError);
  assert.throws(() => normalizeConfig({ duplicateThreshold: -0.1 }), ConfigError);
});

test("normalizeConfig rejects relatedThreshold above duplicateThreshold", () => {
  assert.throws(
    () => normalizeConfig({ duplicateThreshold: 0.4, relatedThreshold: 0.6 }),
    /must not exceed/,
  );
});

test("normalizeConfig validates rule shapes", () => {
  assert.throws(() => normalizeConfig({ rules: [{}] }), /match must be an object/);
  assert.throws(() => normalizeConfig({ rules: [{ match: {} }] }), /at least one condition/);
  assert.throws(
    () => normalizeConfig({ rules: [{ match: { title: "x" } }] }),
    /has no effect/,
  );
  assert.throws(
    () => normalizeConfig({ rules: [{ match: { title: "(" }, type: "bug" }] }),
    /not a valid regular expression/,
  );
  assert.throws(
    () => normalizeConfig({ rules: [{ match: { title: "x" }, type: "nope" }] }),
    /must be one of/,
  );
});

test("normalizeConfig accepts a complete rule", () => {
  const config = normalizeConfig({
    rules: [{ name: "win", match: { title: "windows", label: "bug" }, addLabels: ["area:win"] }],
  });
  assert.equal(config.rules.length, 1);
  assert.equal(config.rules[0]?.name, "win");
});

test("matchesRule requires every condition to hold", () => {
  const rule = { match: { title: "windows", label: "bug" } };
  assert.equal(
    matchesRule(rule, { title: "Windows build fails", body: "", labels: ["Bug"], author: "a" }),
    true,
  );
  assert.equal(
    matchesRule(rule, { title: "Windows build fails", body: "", labels: [], author: "a" }),
    false,
  );
  assert.equal(
    matchesRule(rule, { title: "mac build fails", body: "", labels: ["bug"], author: "a" }),
    false,
  );
});

test("matchesRule matches authors case-insensitively", () => {
  const rule = { match: { author: "Dependabot[bot]" } };
  assert.equal(
    matchesRule(rule, { title: "", body: "", labels: [], author: "dependabot[bot]" }),
    true,
  );
});

test("loadConfig reads a file and fails clearly when missing", () => {
  assert.throws(() => loadConfig("/definitely/not/here.json"), /Config file not found/);
  const config = loadConfig(null);
  assert.equal(config.staleDays, DEFAULT_CONFIG.staleDays);
});
