import type { CommitInfo, ReleaseNotes } from "./types.js";
export declare class GitError extends Error {
    constructor(message: string);
}
/** Parses a Conventional Commit subject line. Non-conventional subjects become `other`. */
export declare function parseConventionalCommit(subject: string, body?: string): {
    type: string;
    scope: string | null;
    description: string;
    breaking: boolean;
};
/** Extracts issue/PR references such as `(#123)` or `closes #42`. */
export declare function extractIssues(text: string): number[];
/** Parses the raw `git log` output produced by {@link collectCommits}. */
export declare function parseGitLog(raw: string): CommitInfo[];
export interface CollectOptions {
    from?: string | null;
    to?: string | null;
    cwd?: string;
}
export declare function collectCommits(options?: CollectOptions): CommitInfo[];
/** Most recent tag, used when `--from` is omitted. */
export declare function latestTag(cwd?: string): string | null;
export interface BuildNotesOptions {
    version?: string | null;
    date?: Date;
    from?: string | null;
    to?: string | null;
    /** Adds commit links and `#123` references. */
    repoUrl?: string | null;
}
export declare function buildReleaseNotes(commits: CommitInfo[], options?: BuildNotesOptions): ReleaseNotes;
export declare function renderReleaseNotes(notes: ReleaseNotes, options?: {
    repoUrl?: string | null;
}): string;
/** Prepends release notes to an existing CHANGELOG, preserving earlier entries. */
export declare function prependToChangelog(path: string, block: string): string;
