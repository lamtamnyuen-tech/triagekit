# Changelog

All notable changes to this project are documented here. The format loosely follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/).

## 0.1.0 — 2026-12-14

First public release. The scope is deliberately small: read a queue export, decide what matters,
say why.

### Added

- `triage` command: type detection (label first, then keywords weighted 3× in the title), P0–P3
  priority scoring with printed reasons, state detection (`ready`, `needs-info`, `stale`,
  `blocked`, `security-review`, `duplicate`), and a Markdown digest.
- Duplicate detection with TF-IDF cosine similarity, English stemming and CJK bigrams; duplicate
  clusters inherit the canonical item's type and priority and include a close command.
- `--fail-on` gates (`p0`, `p1`, `security`, `duplicate`, `stale`) with exit code 3 for CI.
- `release-notes` command: Conventional Commit parsing, breaking-change footers, section ordering,
  changelog prepending, optional commit links.
- `health` command: eleven repository checks with a 0–100 score and a fix hint for each failure.
- `init` command for a starter `triagekit.config.json`.
- Config file support: thresholds, label prefixes, ignore lists and custom rules.
- Zero runtime dependencies; input accepted from a file or stdin; `gh api`-shaped JSON supported.
- 82 tests covering scoring, deduplication, release notes, health checks, rendering and the CLI
  contract; CI on Node 20, 22 and 24.
