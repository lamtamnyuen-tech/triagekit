# Contributing to triagekit

Thanks for taking the time to contribute. This project is maintained in the open and aims to stay
small enough that one person can read it in an afternoon — please help keep it that way.

## Quick setup

```bash
git clone https://github.com/lamtamnyuen-tech/triagekit.git
cd triagekit
npm install
npm test
```

`npm test` builds the TypeScript sources and runs the suite with the built-in `node:test` runner.
No test framework is installed on purpose: the tool has no runtime dependencies and its tests
should not need any either.

## What belongs in a pull request

- **One concern per pull request.** A scoring tweak and a docs rewrite in the same branch are two
  pull requests.
- **A test that fails before your change.** Scoring and dedupe rules are pure functions, so a test
  is usually a few lines next to the existing ones in `test/classify.test.ts` or
  `test/dedupe.test.ts`.
- **A note in `CHANGELOG.md`** under `Unreleased` if behaviour changes for users.
- **Labels stay suggestions.** triagekit never mutates a repository. Features that write to GitHub
  belong in a wrapper script, not in the CLI.

## Reporting a misclassification

The most useful bug report has three parts:

1. The input: a trimmed version of your `issues.json` entry (remove anything private).
2. What triagekit decided, from `--json report.json`.
3. What you expected, and why.

Add it as a fixture in `test/fixtures/` if you can — those files become regression tests.

## Style

- TypeScript, strict mode, ESM, `.js` extensions on relative imports.
- No new runtime dependencies. A pull request that adds one needs an unusually good reason
  (performance, correctness, or a security fix we cannot reasonably implement ourselves).
- Prefer a plain function over a class, and an explicit rule over a heuristic that needs a comment
  to justify itself.
- Comments explain *why*. The code already explains *what*.
- No personal data, tokens or internal URLs in fixtures, tests, screenshots or documentation.

## Review expectations

- Every pull request needs a green CI run: `npm test` and `npm run lint`.
- Substantial changes (new command, new output format, threshold changes) get a short design note
  in the pull request description first. Small fixes can go straight to review.
- Reviewers aim to respond within a week. If a pull request goes quiet for longer than that, feel
  free to leave a comment — that is a process failure on our side, not a rejection.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
feat(triage): support pull request exports
fix(dedupe): keep short Chinese titles comparable
docs: explain priority thresholds
```

`triagekit release-notes` reads these messages when preparing a release, so a good commit message
is also a changelog entry.

## Security

Please do not open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).
