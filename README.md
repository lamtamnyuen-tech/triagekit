# triagekit

A zero-dependency CLI that turns a GitHub issue and PR queue into a prioritized, deduplicated digest.

[![CI](https://github.com/lamtamnyuen-tech/triagekit/actions/workflows/ci.yml/badge.svg)](https://github.com/lamtamnyuen-tech/triagekit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-20%2B-black.svg)](package.json)

Maintainers spend their evenings on triage, not on code: thirty open reports that all sound
urgent, three of which describe the same crash, two that cannot be reproduced. triagekit applies
the same rules a careful maintainer would, consistently, in one pass — and explains every score.

```console
$ triagekit triage --input issues.json --md digest.md

  triagekit · 10 open · 2 need attention

  2 need attention · 3 stale · 1 duplicates · 1 ignored

  Needs attention (2)
   P0 #402 Token leaked in debug logs 0d
        → type:security, priority:P0
   P1 #412 Crash on startup when config file is empty 1d
        → type:bug, priority:P1

  Stale (3)
   P2 #288 Add a --json output mode 102d
        → type:feature, priority:P2, stale
   P2 #377 Memory grows until the process is killed 72d
        → type:bug, priority:P2, stale
   P3 #344 How do I rotate credentials without downtime? 93d
        → type:question, priority:P3, stale
```

## Why

- **No token, no network, no telemetry.** It reads the JSON your `gh` CLI already exports. The
  queue never leaves your machine.
- **Explainable, not clever.** Type, priority and state come from readable rules. The digest prints
  the exact points behind every priority, so a disagreement is a one-line config change.
- **Bilingual.** English and Chinese issue text are both tokenized properly (CJK bigrams), which
  matters for the many projects whose reports arrive in both languages.
- **Useful beyond the queue.** `release-notes` turns Conventional Commits into notes with breaking
  changes called out; `health` scores the maintenance basics with a fix hint for every gap.

## Install

```bash
# run straight from the repository
npx --yes github:lamtamnyuen-tech/triagekit --version

# or from source
git clone https://github.com/lamtamnyuen-tech/triagekit.git
cd triagekit
npm install
npm test
```

Node.js 20 or newer. No runtime dependencies.

## Quick start

```bash
# 1. export the queue you already look at
gh issue list --state open --limit 500 \
  --json number,title,body,labels,author,createdAt,updatedAt,comments > issues.json

# 2. get a decision list
triagekit triage --input issues.json --md digest.md

# 3. optional: make CI fail while a security report is open
triagekit triage --input issues.json --fail-on security
```

## Commands

| Command | What it does |
| --- | --- |
| `triage` | Classify, prioritize, deduplicate and summarize a queue export |
| `release-notes` | Group Conventional Commits into release notes with breaking changes first |
| `health` | Score a repository on license, CI, templates, CODEOWNERS coverage, tests and more |
| `init` | Write a starter `triagekit.config.json` |

Full flag reference: [docs site](https://lamtamnyuen-tech.github.io/triagekit/docs/commands/) or
`triagekit help <command>`.

### What `triage` decides

| Output | Meaning |
| --- | --- |
| `type` | security, bug, performance, docs, feature, question, unknown — labels win, then keywords |
| `priority` | P0 ≥ 60, P1 ≥ 35, P2 ≥ 16, P3 below — base score per type plus label, reaction, comment and age bonuses |
| `state` | ready, needs-info, stale, blocked, security-review, duplicate |
| `duplicateOf` | clustered by TF-IDF cosine similarity, canonical = lowest issue number |

A bug report missing reproduction steps or a version is reported as `needs-info` only after
`needsInfoDays` of silence, because asking twice is worse than asking once.

## Configuration

Optional. `triagekit init` writes this, `triagekit.config.json` is picked up automatically:

```json
{
  "staleDays": 30,
  "needsInfoDays": 7,
  "duplicateThreshold": 0.5,
  "ignore": {
    "labels": ["wontfix", "duplicate", "invalid", "stale"],
    "authors": ["dependabot[bot]", "renovate[bot]"]
  },
  "rules": [
    { "name": "Windows area", "match": { "title": "windows|win32" }, "addLabels": ["area:windows"] },
    { "name": "Packaging bug", "match": { "title": "install|npm|pip", "label": "bug" }, "addLabels": ["area:packaging"] }
  ]
}
```

Invalid configuration fails loudly with the offending key, never silently. Details in
[triagekit.config.json docs](https://lamtamnyuen-tech.github.io/triagekit/docs/configuration/).

## Automation

`triagekit` is designed to run in CI: exit code 0 for clean, 1 for a runtime error, 2 for a usage
error, 3 when a `--fail-on` gate matches. See
[`.github/workflows/triage.yml`](.github/workflows/triage.yml) — this repository runs the tool on
itself every week.

```yaml
- uses: lamtamnyuen-tech/triagekit@main
  with:
    args: triage --input issues.json --md digest.md --fail-on security
```

Recipes for a weekly digest, a nightly gate and auto-labelling new issues are in
[docs/github-actions](https://lamtamnyuen-tech.github.io/triagekit/docs/github-actions/).

## Development

```bash
npm install     # installs dev dependencies (TypeScript, Next.js for the docs site)
npm test        # builds and runs 82 tests with node:test
npm run lint    # eslint over src, test and app
npm run build   # compile the CLI to dist/
npm run site:dev  # docs site at http://localhost:3000
```

The CLI is `src/`, the tests are `test/`, the documentation site is `app/` (Next.js, statically
exported). Scoring and dedupe rules are pure functions, which is why the tests can assert on a
fixed example queue in [`examples/issues.json`](examples/issues.json).

## Contributing

Issues and pull requests are welcome — start with [CONTRIBUTING.md](CONTRIBUTING.md). If triagekit
mislabels something in your repository, that report is the most valuable contribution you can
make: attach the input you used and the label you expected.

## License

[MIT](LICENSE)
