/**
 * triagekit — programmatic API.
 *
 * The CLI is a thin wrapper around these functions, so the same triage logic
 * can run inside a GitHub Action, a bot, or a custom dashboard.
 */
export type {
  CheckStatus,
  CommitInfo,
  DuplicateCluster,
  HealthCheck,
  HealthReport,
  ItemState,
  ItemType,
  Priority,
  PrioritySignal,
  QueueItem,
  ReleaseNotes,
  SimilarityPair,
  TriageItem,
  TriageReport,
  TriageSummary,
  TypeSignal,
} from "./types.js";

export {
  CONFIG_FILE,
  ConfigError,
  DEFAULT_CONFIG,
  findConfigFile,
  loadConfig,
  matchesRule,
  normalizeConfig,
  type Rule,
  type RuleMatch,
  type TriagekitConfig,
} from "./config.js";

export { InputError, normalizeQueue, parseQueue, readQueueInput } from "./input.js";

export {
  buildTriageItem,
  detectState,
  detectType,
  missingReportDetails,
  scorePriority,
  type ClassifyContext,
} from "./classify.js";

export {
  buildVectors,
  cosine,
  findDuplicates,
  tokenize,
  type DedupeOptions,
  type DedupeResult,
  type Document,
} from "./dedupe.js";

export { analyzeQueue, failingItems, isIgnored, parseGate, summarize, type Gate } from "./triage.js";

export { duplicateCommand, renderMarkdown, renderTerminal, triageCommand, type DigestOptions } from "./digest.js";

export {
  GitError,
  buildReleaseNotes,
  collectCommits,
  extractIssues,
  latestTag,
  parseConventionalCommit,
  parseGitLog,
  prependToChangelog,
  renderReleaseNotes,
} from "./release-notes.js";

export {
  analyzeHealth,
  findCodeownersFile,
  isCovered,
  listSourceDirs,
  parseCodeowners,
  renderHealthMarkdown,
  type CodeownersRule,
} from "./health.js";

export { formatTable, visualWidth } from "./table.js";
