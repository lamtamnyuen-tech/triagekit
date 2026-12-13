import type { Metadata } from "next";
import Code from "../../components/Code";

export const metadata: Metadata = {
  title: "Automation",
  description:
    "Run triagekit on a schedule, gate CI on security reports, and label new issues automatically.",
};

export default function Automation() {
  return (
    <>
      <h1>Automation</h1>
      <p>
        The CLI is built to be the boring part of a workflow: deterministic output, useful exit
        codes, and JSON for anything that needs a machine decision. Three recipes cover most
        maintainer setups.
      </p>

      <h2>1. A weekly digest in the job summary</h2>
      <p>
        This runs every Monday, exports the queue with the built-in token, and appends the digest to
        the workflow summary. No third-party action, no stored secret.
      </p>
      <Code title=".github/workflows/weekly-triage.yml" language="yaml">{`name: Weekly triage digest

on:
  schedule:
    - cron: "0 8 * * 1"
  workflow_dispatch:

jobs:
  digest:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: read
    steps:
      - uses: actions/checkout@v4

      - name: Export the queue
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          gh issue list --state open --limit 500 \\
            --json number,title,body,labels,author,createdAt,updatedAt,comments \\
            > issues.json

      - name: Build the digest
        run: |
          npx --yes github:lamtamnyuen-tech/triagekit triage \\
            --input issues.json \\
            --md digest.md \\
            --repo "\${{ github.repository }}"

      - name: Publish to the job summary
        run: cat digest.md >> "$GITHUB_STEP_SUMMARY"

      - name: Keep the artefact
        uses: actions/upload-artifact@v4
        with:
          name: triage-digest
          path: digest.md`}</Code>

      <h2>2. A nightly gate on security and P0 items</h2>
      <p>
        A failing scheduled workflow is a notification you cannot mute by accident. Use it for the
        two categories that should never sit untouched.
      </p>
      <Code title=".github/workflows/triage-gate.yml" language="yaml">{`name: Triage gate

on:
  schedule:
    - cron: "0 6 * * *"
  workflow_dispatch:

jobs:
  gate:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: read
    steps:
      - uses: actions/checkout@v4

      - name: Export the queue
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          gh issue list --state open --limit 500 \\
            --json number,title,body,labels,author,createdAt,updatedAt,comments \\
            > issues.json

      - name: Fail when a security report is open
        run: |
          npx --yes github:lamtamnyuen-tech/triagekit triage \\
            --input issues.json \\
            --fail-on security`}</Code>
      <p>
        <code>--fail-on</code> accepts <code>p0</code>, <code>p1</code>, <code>security</code>,{" "}
        <code>duplicate</code> and <code>stale</code>. A match exits with code 3 and prints the
        offending item numbers to stderr.
      </p>

      <h2>3. Label new issues automatically</h2>
      <p>
        The JSON report contains the suggested labels per item, so a few lines of{" "}
        <code>jq</code> are enough to apply them. Start in dry-run mode: comment the{" "}
        <code>gh issue edit</code> line and read the workflow logs for a week first.
      </p>
      <Code title=".github/workflows/auto-label.yml" language="yaml">{`name: Auto-label new issues

on:
  issues:
    types: [opened]

jobs:
  label:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: write
    steps:
      - uses: actions/checkout@v4

      - name: Export just this issue
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          gh issue view "\${{ github.event.issue.number }}" \\
            --json number,title,body,labels,author,createdAt,updatedAt,comments \\
            | jq '[.]' > issue.json

      - name: Triage
        run: |
          npx --yes github:lamtamnyuen-tech/triagekit triage \\
            --input issue.json --json report.json

      - name: Apply the suggested labels
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          labels=$(jq -r '.items[0].suggestedLabels | join(",")' report.json)
          if [ -n "$labels" ]; then
            gh issue edit "\${{ github.event.issue.number }}" --add-label "$labels"
          fi`}</Code>

      <h2>Using the composite action</h2>
      <p>
        The repository ships an <code>action.yml</code>, so you can skip the{" "}
        <code>npx</code> call. Build steps are cached by npm, but expect the first run to take a
        little longer.
      </p>
      <Code language="yaml">{`- uses: lamtamnyuen-tech/triagekit@main
  with:
    args: triage --input issues.json --md digest.md --fail-on security`}</Code>

      <h2>CI that proves the tool works</h2>
      <p>
        The project runs its own suite on Node 20, 22 and 24, plus a lint job and a release-notes
        smoke test. If a change breaks the scoring rules, the tests that assert on the sample queue
        fail before a maintainer sees the diff.
      </p>
      <Code language="shell">{`npm test        # build + 82 tests
npm run lint    # eslint, including the docs site
npm run build   # compile the CLI to dist/`}</Code>
    </>
  );
}
