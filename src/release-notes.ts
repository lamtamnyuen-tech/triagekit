import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { CommitInfo, ReleaseNotes } from "./types.js";
import { isoDate } from "./util.js";

const SECTION_TITLES: Record<string, string> = {
  feat: "Features",
  fix: "Bug Fixes",
  perf: "Performance",
  refactor: "Refactoring",
  docs: "Documentation",
  build: "Build System",
  ci: "Continuous Integration",
  test: "Tests",
  style: "Styles",
  chore: "Chores",
  revert: "Reverts",
};

const SECTION_ORDER = Object.keys(SECTION_TITLES);

const CONVENTIONAL = /^(?<type>[a-zA-Z]+)(?:\((?<scope>[^)]*)\))?(?<breaking>!)?:\s*(?<description>.+)$/;
const FIELD = "\u001f";
const RECORD = "\u001e";

export class GitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GitError";
  }
}

/** Parses a Conventional Commit subject line. Non-conventional subjects become `other`. */
export function parseConventionalCommit(subject: string, body = ""): {
  type: string;
  scope: string | null;
  description: string;
  breaking: boolean;
} {
  const match = CONVENTIONAL.exec(subject.trim());
  const breakingInBody = /BREAKING[ -]CHANGE:/i.test(body);
  if (!match || !match.groups) {
    return {
      type: "other",
      scope: null,
      description: subject.trim(),
      breaking: breakingInBody,
    };
  }
  const type = (match.groups["type"] ?? "other").toLowerCase();
  const description = (match.groups["description"] ?? "").trim();
  return {
    type: SECTION_TITLES[type] ? type : "other",
    scope: match.groups["scope"]?.trim() || null,
    description,
    breaking: match.groups["breaking"] === "!" || breakingInBody,
  };
}

/** Extracts issue/PR references such as `(#123)` or `closes #42`. */
export function extractIssues(text: string): number[] {
  const found = new Set<number>();
  for (const match of text.matchAll(/#(\d+)/g)) {
    found.add(Number(match[1]));
  }
  return [...found].sort((left, right) => left - right);
}

/** Parses the raw `git log` output produced by {@link collectCommits}. */
export function parseGitLog(raw: string): CommitInfo[] {
  return raw
    .split(RECORD)
    .map((record) => record.replace(/^\r?\n/, ""))
    .filter((record) => record.trim() !== "")
    .map((record) => {
      const [sha = "", shortSha = "", subject = "", body = ""] = record.split(FIELD);
      const parsed = parseConventionalCommit(subject, body);
      return {
        sha: sha.trim(),
        shortSha: shortSha.trim(),
        subject: subject.trim(),
        body: body.trim(),
        type: parsed.type,
        scope: parsed.scope,
        description: parsed.description,
        breaking: parsed.breaking,
        issues: extractIssues(`${subject}\n${body}`),
      } satisfies CommitInfo;
    });
}

export interface CollectOptions {
  from?: string | null;
  to?: string | null;
  cwd?: string;
}

export function collectCommits(options: CollectOptions = {}): CommitInfo[] {
  const cwd = options.cwd ?? process.cwd();
  if (!existsSync(cwd)) throw new GitError(`Repository not found: ${cwd}`);

  const range = options.from ? `${options.from}..${options.to ?? "HEAD"}` : (options.to ?? "HEAD");
  const format = ["%H", "%h", "%s", "%b"].join(FIELD) + RECORD;
  try {
    const raw = execFileSync(
      "git",
      ["log", "--no-merges", `--pretty=format:${format}`, range],
      { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
    );
    return parseGitLog(raw);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new GitError(
      `Could not read git history (${reason.split("\n")[0]}). Run triagekit inside a git repository.`,
    );
  }
}

/** Most recent tag, used when `--from` is omitted. */
export function latestTag(cwd: string = process.cwd()): string | null {
  try {
    const tag = execFileSync("git", ["describe", "--tags", "--abbrev=0"], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return tag === "" ? null : tag;
  } catch {
    return null;
  }
}

export interface BuildNotesOptions {
  version?: string | null;
  date?: Date;
  from?: string | null;
  to?: string | null;
  /** Adds commit links and `#123` references. */
  repoUrl?: string | null;
}

export function buildReleaseNotes(commits: CommitInfo[], options: BuildNotesOptions = {}): ReleaseNotes {
  const breaking = commits.filter((commit) => commit.breaking);
  const bySection = new Map<string, CommitInfo[]>();

  for (const commit of commits) {
    // Non-conventional subjects are noise in a changelog; they are only shown
    // when they carry a breaking change.
    if (commit.type === "other") continue;
    const list = bySection.get(commit.type);
    if (list) list.push(commit);
    else bySection.set(commit.type, [commit]);
  }

  const sections = [...bySection.entries()]
    .sort((left, right) => sectionRank(left[0]) - sectionRank(right[0]))
    .map(([type, list]) => ({
      title: SECTION_TITLES[type] ?? "Other Changes",
      commits: list.sort((a, b) => a.description.localeCompare(b.description)),
    }));

  return {
    version: options.version ?? null,
    date: isoDate(options.date ?? new Date()),
    from: options.from ?? null,
    to: options.to ?? null,
    total: commits.length,
    breaking,
    sections,
    omitted: commits.filter((commit) => commit.type === "other" && !commit.breaking).length,
  };
}

function sectionRank(type: string): number {
  const index = SECTION_ORDER.indexOf(type);
  return index === -1 ? SECTION_ORDER.length : index;
}

export function renderReleaseNotes(notes: ReleaseNotes, options: { repoUrl?: string | null } = {}): string {
  const lines: string[] = [];
  const heading = notes.version ? `## ${notes.version} (${notes.date})` : `## Unreleased (${notes.date})`;
  lines.push(heading, "");

  if (notes.breaking.length > 0) {
    lines.push("### ⚠ Breaking changes", "");
    for (const commit of notes.breaking) {
      lines.push(`- ${formatCommit(commit, options.repoUrl)}`);
    }
    lines.push("");
  }

  for (const section of notes.sections) {
    lines.push(`### ${section.title}`, "");
    for (const commit of section.commits) {
      lines.push(`- ${formatCommit(commit, options.repoUrl)}`);
    }
    lines.push("");
  }

  const scope =
    notes.from && notes.to ? `Commits ${notes.from}..${notes.to}` : `${notes.total} commit(s)`;
  lines.push(`_${scope} · ${notes.total} commit(s)_`, "");
  return lines.join("\n");
}

function formatCommit(commit: CommitInfo, repoUrl?: string | null): string {
  const scope = commit.scope ? `**${commit.scope}:** ` : "";
  // `feat: thing (#12)` would otherwise print the reference twice.
  const description = commit.description.replace(/\s*\(#\d+\)\s*$/, "");
  const issues = commit.issues.length > 0 ? ` (${commit.issues.map((n) => `#${n}`).join(", ")})` : "";
  const reference = repoUrl
    ? `([${commit.shortSha}](${repoUrl.replace(/\/$/, "")}/commit/${commit.sha}))`
    : `(${commit.shortSha})`;
  return `${scope}${description}${issues} ${reference}`;
}

/** Prepends release notes to an existing CHANGELOG, preserving earlier entries. */
export function prependToChangelog(path: string, block: string): string {
  const header = "# Changelog\n\nAll notable changes to this project are documented here.\n\n";
  if (!existsSync(path)) {
    const content = `${header}${block}`;
    writeFileSync(path, content, "utf8");
    return content;
  }
  const existing = readFileSync(path, "utf8");
  const withoutHeader = existing.replace(/^#[^\n]*\n+/, "");
  const content = `${header}${block}\n${withoutHeader}`;
  writeFileSync(path, content, "utf8");
  return content;
}
