/**
 * Public types shared by every command.
 *
 * The input format intentionally mirrors `gh issue list --json ...` and
 * `gh pr list --json ...` so the CLI can consume their output unchanged.
 */
/**
 * An issue or pull request after normalization.
 *
 * {@link normalizeQueue} converts the many shapes produced by `gh` into this
 * single, fully populated shape so the rest of the code never has to guess.
 */
export interface QueueItem {
    number: number;
    title: string;
    body: string;
    state: string;
    kind: "issue" | "pr";
    labels: string[];
    author: string;
    createdAt: string | null;
    updatedAt: string | null;
    comments: number;
    reactions: number;
    isDraft?: boolean;
    url?: string;
}
export type ItemType = "security" | "bug" | "performance" | "docs" | "feature" | "question" | "chore" | "unknown";
export type Priority = "P0" | "P1" | "P2" | "P3";
export type ItemState = "ready" | "needs-info" | "stale" | "blocked" | "security-review" | "duplicate";
export interface TypeSignal {
    type: ItemType;
    reason: string;
}
export interface PrioritySignal {
    priority: Priority;
    score: number;
    reasons: string[];
}
export interface TriageItem {
    number: number;
    title: string;
    kind: "issue" | "pr";
    author: string;
    labels: string[];
    ageDays: number;
    idleDays: number;
    type: ItemType;
    typeReason: string;
    priority: Priority;
    priorityScore: number;
    priorityReasons: string[];
    state: ItemState;
    stateReasons: string[];
    suggestedLabels: string[];
    duplicateOf: number | null;
    similarity: number | null;
    url: string;
}
export interface DuplicateCluster {
    id: number;
    canonical: number;
    members: number[];
    similarity: number;
}
/** A scored pair of items, used for duplicate clusters and "related" hints. */
export interface SimilarityPair {
    a: number;
    b: number;
    score: number;
}
export interface TriageSummary {
    total: number;
    ignored: number;
    byType: Record<string, number>;
    byPriority: Record<string, number>;
    byState: Record<string, number>;
    needAttention: number;
    stale: number;
    duplicates: number;
}
export interface TriageReport {
    generatedAt: string;
    items: TriageItem[];
    clusters: DuplicateCluster[];
    related: SimilarityPair[];
    summary: TriageSummary;
}
export interface CommitInfo {
    sha: string;
    shortSha: string;
    subject: string;
    body: string;
    type: string;
    scope: string | null;
    description: string;
    breaking: boolean;
    issues: number[];
}
export interface ReleaseNotes {
    version: string | null;
    date: string;
    from: string | null;
    to: string | null;
    total: number;
    breaking: CommitInfo[];
    sections: Array<{
        title: string;
        commits: CommitInfo[];
    }>;
    omitted: number;
}
export type CheckStatus = "pass" | "warn" | "fail";
export interface HealthCheck {
    id: string;
    title: string;
    status: CheckStatus;
    detail: string;
    hint?: string;
}
export interface HealthReport {
    root: string;
    score: number;
    grade: "A" | "B" | "C" | "D";
    checks: HealthCheck[];
}
