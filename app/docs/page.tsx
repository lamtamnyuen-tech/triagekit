import type { Metadata } from "next";
import Link from "next/link";
import Code from "../components/Code";

export const metadata: Metadata = {
  title: "Getting started",
  description:
    "Install triagekit, export your queue with the GitHub CLI, and read the first maintainer digest.",
};

export default function GettingStarted() {
  return (
    <>
      <h1>Getting started</h1>
      <p>
        triagekit is a command line tool that reads a JSON export of GitHub issues and pull
        requests and writes a digest a maintainer can act on: what needs attention, what is waiting
        on a reporter, what is stale, what looks like a duplicate, and which labels to apply.
      </p>
      <p>
        It never talks to the GitHub API. Authentication stays with the <code>gh</code> CLI you
        already use, and the export is a file on your machine.
      </p>

      <h2>Requirements</h2>
      <ul>
        <li>Node.js 20 or newer (22 and 24 are covered by CI).</li>
        <li>
          The <code>gh</code> CLI, only to produce the export.
        </li>
        <li>
          <code>git</code>, only for the <code>release-notes</code> command.
        </li>
      </ul>

      <h2>Install</h2>
      <p>Run it straight from the repository, without installing anything globally:</p>
      <Code language="shell">{`npx --yes github:lamtamnyuen-tech/triagekit --version`}</Code>
      <p>Or clone it and work on the source, which is also how you run the test suite:</p>
      <Code language="shell">{`git clone https://github.com/lamtamnyuen-tech/triagekit.git
cd triagekit
npm install
npm test
node dist/src/cli.js --help`}</Code>

      <h2>Export your queue</h2>
      <p>
        Ask <code>gh</code> for the fields triagekit needs. The same shape works for pull requests;
        swap <code>issue</code> for <code>pr</code>.
      </p>
      <Code title="fetch the queue" language="shell">{`gh issue list --state open --limit 500 \\
  --json number,title,body,labels,author,createdAt,updatedAt,comments \\
  > issues.json`}</Code>
      <p>
        A bare JSON array is fine, and so is the shape returned by <code>gh api</code> (with{" "}
        <code>user</code>, <code>created_at</code> and <code>label</code> objects), or an object
        with an <code>items</code> array. Unknown fields are ignored, missing fields fall back to
        neutral values.
      </p>

      <h2>Run the triage</h2>
      <Code title="first digest" language="shell">{`triagekit triage --input issues.json --md digest.md`}</Code>
      <p>
        Without <code>--md</code> you get a compact terminal summary. With it you get a Markdown
        file you can paste into a weekly update, an issue, or a release checklist:
      </p>
      <Code dark title="digest.md (excerpt)" language="markdown">{`# Maintainer digest

_10 open item(s) · 2 need attention · 3 stale · 1 duplicate(s) · generated 2026-12-14_

## Needs attention now

| Item | Priority | Type     | Title                                      | Author          | Idle |
| ---- | -------- | -------- | ------------------------------------------ | --------------- | ---- |
| #402 | P0       | security | Token leaked in debug logs                 | @sec-researcher | 0d   |
| #412 | P1       | bug      | Crash on startup when config file is empty | @octo-dev       | 1d   |

- **#402 Token leaked in debug logs** — possible security report — follow the private disclosure process before replying
  - \`gh issue edit 402 --add-label "type:security" --add-label "priority:P0"\``}</Code>

      <h2>Reading the digest</h2>
      <h3>Type</h3>
      <p>
        A label wins over text, otherwise keywords in the title weigh three times more than keywords
        in the body.
      </p>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Typical signal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>security</td>
            <td>vulnerability, CVE, leaked token, 漏洞, 越权</td>
          </tr>
          <tr>
            <td>bug</td>
            <td>crash, error, regression, 报错, 崩溃</td>
          </tr>
          <tr>
            <td>performance</td>
            <td>slow, memory leak, latency, 卡顿</td>
          </tr>
          <tr>
            <td>docs</td>
            <td>readme, typo, documentation, 文档</td>
          </tr>
          <tr>
            <td>feature</td>
            <td>feature request, would be nice, 建议, 支持</td>
          </tr>
          <tr>
            <td>question</td>
            <td>how do I, is it possible, 请问, 如何</td>
          </tr>
          <tr>
            <td>unknown</td>
            <td>no label and no keyword match — usually worth a manual look</td>
          </tr>
        </tbody>
      </table>

      <h3>Priority</h3>
      <p>
        Priority is a weighted score, not a model prediction. Base points come from the type,
        bonuses from labels, reactions, comment count and age. Every point is printed in the digest.
      </p>
      <table>
        <thead>
          <tr>
            <th>Priority</th>
            <th>Score</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>P0</td>
            <td>≥ 60</td>
            <td>security report or explicitly critical — look today</td>
          </tr>
          <tr>
            <td>P1</td>
            <td>≥ 35</td>
            <td>confirmed bug or heavily upvoted request</td>
          </tr>
          <tr>
            <td>P2</td>
            <td>≥ 16</td>
            <td>normal queue</td>
          </tr>
          <tr>
            <td>P3</td>
            <td>&lt; 16</td>
            <td>docs, questions, small requests</td>
          </tr>
        </tbody>
      </table>

      <h3>State</h3>
      <table>
        <thead>
          <tr>
            <th>State</th>
            <th>What it means</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ready</td>
            <td>nothing is blocking a maintainer reply</td>
          </tr>
          <tr>
            <td>needs-info</td>
            <td>a bug report is missing repro steps, version or detail</td>
          </tr>
          <tr>
            <td>stale</td>
            <td>no activity for <code>staleDays</code>, and not pinned or security</td>
          </tr>
          <tr>
            <td>blocked</td>
            <td>labelled blocked / on hold / needs decision</td>
          </tr>
          <tr>
            <td>security-review</td>
            <td>possible vulnerability — use the private disclosure path first</td>
          </tr>
          <tr>
            <td>duplicate</td>
            <td>similarity above <code>duplicateThreshold</code> with an earlier item</td>
          </tr>
        </tbody>
      </table>

      <h2>Machine-readable output</h2>
      <p>
        <code>--json report.json</code> writes the full report: every item, every score reason, and
        the duplicate clusters. That is the same data the digest is rendered from, and the same
        functions are exported from the package if you would rather call them directly.
      </p>

      <h2>Next steps</h2>
      <ul>
        <li>
          <Link href="/docs/commands">CLI reference</Link> — every flag and the algorithm behind it.
        </li>
        <li>
          <Link href="/docs/configuration">Configuration</Link> — tune thresholds, ignore bots, add
          your own label rules.
        </li>
        <li>
          <Link href="/docs/github-actions">Automation</Link> — run it weekly and gate CI on P0
          items.
        </li>
      </ul>
    </>
  );
}
