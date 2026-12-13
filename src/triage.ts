import type { TriagekitConfig } from "./config.js";
import { buildTriageItem } from "./classify.js";
import { findDuplicates } from "./dedupe.js";
import type {
  DuplicateCluster,
  Priority,
  QueueItem,
  SimilarityPair,
  TriageItem,
  TriageReport,
  TriageSummary,
} from "./types.js";

export const PRIORITY_ORDER: Record<Priority, number> = { P0: 0, P1: 1, P2: 2, P3: 3 };

export function isIgnored(item: QueueItem, config: TriagekitConfig): boolean {
  const labels = (item.labels ?? []).map((label) => label.toLowerCase());
  const ignoredLabels = config.ignore.labels.map((label) => label.toLowerCase());
  if (labels.some((label) => ignoredLabels.includes(label))) return true;
  const author = (item.author ?? "").toLowerCase();
  return config.ignore.authors.some((login) => login.toLowerCase() === author);
}

/** Turns a raw queue export into a report: classification, dedupe and counts. */
export function analyzeQueue(
  items: QueueItem[],
  config: TriagekitConfig,
  now: Date = new Date(),
): TriageReport {
  const kept = items.filter((item) => !isIgnored(item, config));
  const ignored = items.length - kept.length;

  const triaged = kept.map((item) => buildTriageItem(item, { config, now }));

  const { clusters, pairs } = findDuplicates(
    kept.map((item) => ({
      number: item.number,
      title: item.title,
      body: item.body ?? "",
    })),
    { threshold: config.duplicateThreshold, related: config.relatedThreshold },
  );

  applyClusters(triaged, clusters, pairs);

  const related = pairs
    .filter((pair) => pair.score < config.duplicateThreshold)
    .slice(0, 10);

  const ordered = [...triaged].sort((left, right) => {
    const byPriority = PRIORITY_ORDER[left.priority] - PRIORITY_ORDER[right.priority];
    if (byPriority !== 0) return byPriority;
    if (left.idleDays !== right.idleDays) return right.idleDays - left.idleDays;
    return left.number - right.number;
  });

  return {
    generatedAt: now.toISOString(),
    items: ordered,
    clusters,
    related,
    summary: summarize(triaged, ignored),
  };
}

function applyClusters(
  items: TriageItem[],
  clusters: DuplicateCluster[],
  pairs: SimilarityPair[],
): void {
  const byNumber = new Map(items.map((item) => [item.number, item]));
  const score = new Map(pairs.map((pair) => [`${pair.a}:${pair.b}`, pair.score]));

  for (const cluster of clusters) {
    const canonical = byNumber.get(cluster.canonical);
    if (canonical) {
      canonical.stateReasons.push(
        `${cluster.members.length - 1} similar report(s) grouped under this item`,
      );
    }
    for (const number of cluster.members) {
      if (number === cluster.canonical) continue;
      const item = byNumber.get(number);
      if (!item) continue;
      item.duplicateOf = cluster.canonical;
      item.similarity = score.get(`${Math.min(number, cluster.canonical)}:${Math.max(number, cluster.canonical)}`) ?? cluster.similarity;
      if (item.state === "security-review") {
        item.stateReasons.push(`also looks like #${cluster.canonical}; triage both as one report`);
        continue;
      }
      item.state = "duplicate";
      item.stateReasons.push(
        `likely duplicate of #${cluster.canonical} (${Math.round((item.similarity ?? 0) * 100)}% similar)`,
      );
      // A duplicate is the same report, so it inherits the canonical triage.
      if (canonical) {
        item.type = canonical.type;
        item.typeReason = `same report as #${cluster.canonical}`;
        item.priority = canonical.priority;
        item.priorityReasons = [`same priority as #${cluster.canonical}`];
      }
      item.suggestedLabels = [];
    }
  }
}

export function summarize(items: TriageItem[], ignored = 0): TriageSummary {
  const byType: Record<string, number> = {};
  const byPriority: Record<string, number> = {};
  const byState: Record<string, number> = {};

  for (const item of items) {
    byType[item.type] = (byType[item.type] ?? 0) + 1;
    byPriority[item.priority] = (byPriority[item.priority] ?? 0) + 1;
    byState[item.state] = (byState[item.state] ?? 0) + 1;
  }

  const needAttention = items.filter(
    (item) =>
      item.state !== "duplicate" &&
      item.state !== "stale" &&
      (item.priority === "P0" || item.priority === "P1" || item.state === "security-review"),
  ).length;

  return {
    total: items.length,
    ignored,
    byType,
    byPriority,
    byState,
    needAttention,
    stale: items.filter((item) => item.state === "stale").length,
    duplicates: items.filter((item) => item.duplicateOf !== null).length,
  };
}

export type Gate = "p0" | "p1" | "security" | "duplicate" | "stale";

/** Items that should fail a CI gate for the given threshold. */
export function failingItems(report: TriageReport, gate: Gate): TriageItem[] {
  switch (gate) {
    case "p0":
      return report.items.filter(
        (item) => item.priority === "P0" && item.state !== "duplicate" && item.state !== "stale",
      );
    case "p1":
      return report.items.filter(
        (item) =>
          (item.priority === "P0" || item.priority === "P1") &&
          item.state !== "duplicate" &&
          item.state !== "stale",
      );
    case "security":
      return report.items.filter((item) => item.type === "security");
    case "duplicate":
      return report.items.filter((item) => item.duplicateOf !== null);
    case "stale":
      return report.items.filter((item) => item.state === "stale");
  }
}

export function parseGate(value: string): Gate | null {
  const normalized = value.toLowerCase();
  const gates: Gate[] = ["p0", "p1", "security", "duplicate", "stale"];
  return gates.includes(normalized as Gate) ? (normalized as Gate) : null;
}
