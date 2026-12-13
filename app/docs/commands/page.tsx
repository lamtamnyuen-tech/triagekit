import type { Metadata } from "next";
import Code from "../../components/Code";

export const metadata: Metadata = {
  title: "CLI reference",
  description: "Every triagekit command, flag, exit code and scoring rule.",
};

const commands = [
  {
    id: "triage",
    synopsis: "triagekit triage --input <file|-> [options]",
    summary:
      "Classify, prioritize, deduplicate and summarize a queue export. This is the command the whole tool exists for.",
  },
  {
    id: "release-notes",
    synopsis: "triagekit release-notes [options]",
    summary:
      "Read Conventional Commits from git history and render grouped release notes, with breaking changes called out first.",
  },
  {
    id: "health",
    synopsis: "triagekit health [options]",
    summary:
      "Score a repository on the maintenance basics: license, CI, templates, CODEOWNERS coverage, tests, changelog and dependency automation.",
  },
  {
    id: "init",
    synopsis: "triagekit init [--force]",
    summary: "Write a starter triagekit.config.json with two example rules.",
  },
];

export default function CommandReference() {
  return (
    <>
      <h1>CLI reference</h1>
      <p>
        All commands share these options: <code>--config &lt;path&gt;</code>,{" "}
        <code>--no-color</code>, <code>-h</code> / <code>--help</code> and <code>-v</code> /{" "}
        <code>--version</code>.
      </p>

      <h2>Commands at a glance</h2>
      <table>
        <thead>
          <tr>
            <th>Command</th>
            <th>Synopsis</th>
          </tr>
        </thead>
        <tbody>
          {commands.map((command) => (
            <tr key={command.id}>
              <td>
                <code>{command.id}</code>
              </td>
              <td>
                <code>{command.synopsis}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="triage">triage</h2>
      <p>{commands[0]?.summary}</p>
      <Code language="shell">{`gh issue list --state open --limit 500 \\
  --json number,title,body,labels,author,createdAt,updatedAt,comments > issues.json

triagekit triage --input issues.json --md digest.md --json report.json`}</Code>

      <h3>Options</h3>
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>--input &lt;file|-&gt;</code>
            </td>
            <td>required</td>
            <td>
              Queue export. <code>-</code> reads stdin.
            </td>
          </tr>
          <tr>
            <td>
              <code>--md &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Write the Markdown digest.</td>
          </tr>
          <tr>
            <td>
              <code>--json &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Write the full report, including score reasons.</td>
          </tr>
          <tr>
            <td>
              <code>--limit &lt;n&gt;</code>
            </td>
            <td>20</td>
            <td>Rows per section in the digest.</td>
          </tr>
          <tr>
            <td>
              <code>--now &lt;date&gt;</code>
            </td>
            <td>today</td>
            <td>Evaluate age and staleness against a fixed date.</td>
          </tr>
          <tr>
            <td>
              <code>--repo &lt;owner/name&gt;</code>
            </td>
            <td>—</td>
            <td>
              Adds <code>-R owner/name</code> to the suggested <code>gh</code> commands.
            </td>
          </tr>
          <tr>
            <td>
              <code>--fail-on &lt;gate&gt;</code>
            </td>
            <td>—</td>
            <td>
              Exit 3 when a gate matches: <code>p0</code>, <code>p1</code>, <code>security</code>,{" "}
              <code>duplicate</code>, <code>stale</code>.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>How priority is scored</h3>
      <p>Base points come from the detected type:</p>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Base</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>security</td>
            <td>60</td>
          </tr>
          <tr>
            <td>bug</td>
            <td>22</td>
          </tr>
          <tr>
            <td>performance</td>
            <td>14</td>
          </tr>
          <tr>
            <td>feature</td>
            <td>8</td>
          </tr>
          <tr>
            <td>unknown</td>
            <td>6</td>
          </tr>
          <tr>
            <td>docs</td>
            <td>3</td>
          </tr>
          <tr>
            <td>question</td>
            <td>2</td>
          </tr>
        </tbody>
      </table>
      <p>Bonuses are added on top and printed with every item:</p>
      <ul>
        <li>critical / blocker / P0 label: +40, high / important / P1 label: +20</li>
        <li>crash, data loss, outage, “cannot start” wording: +12</li>
        <li>20+ reactions: +8, 5+ reactions: +4</li>
        <li>15+ comments: +5, 5+ comments: +2</li>
        <li>open for 90+ days: +3</li>
      </ul>

      <h3>How duplicates are detected</h3>
      <p>
        Titles and bodies are tokenized (English words are lightly stemmed, Chinese text becomes
        bigrams), weighted with TF-IDF, and compared with cosine similarity. Pairs above{" "}
        <code>duplicateThreshold</code> (default <code>0.5</code>) are merged into a cluster, with
        the lowest issue number as canonical. Duplicates inherit the canonical type and priority and
        come with a ready-to-run close command.
      </p>
      <p>
        Only items that share a rare token are compared, so the comparison stays fast on a few
        thousand issues.
      </p>

      <h2 id="release-notes">release-notes</h2>
      <p>{commands[1]?.summary}</p>
      <Code language="shell">{`triagekit release-notes --from v1.2.0 --version v1.3.0 \\
  --repo-url https://github.com/acme/tool

# append to (or create) a changelog
triagekit release-notes --version v1.3.0 --write CHANGELOG.md`}</Code>
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>--from &lt;rev&gt;</code>
            </td>
            <td>latest tag</td>
            <td>Start of the range.</td>
          </tr>
          <tr>
            <td>
              <code>--to &lt;rev&gt;</code>
            </td>
            <td>HEAD</td>
            <td>End of the range.</td>
          </tr>
          <tr>
            <td>
              <code>--version &lt;label&gt;</code>
            </td>
            <td>Unreleased</td>
            <td>Heading text.</td>
          </tr>
          <tr>
            <td>
              <code>--date &lt;YYYY-MM-DD&gt;</code>
            </td>
            <td>today</td>
            <td>Date in the heading.</td>
          </tr>
          <tr>
            <td>
              <code>--repo-url &lt;url&gt;</code>
            </td>
            <td>—</td>
            <td>Adds commit links.</td>
          </tr>
          <tr>
            <td>
              <code>--json &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Write parsed commits and sections.</td>
          </tr>
          <tr>
            <td>
              <code>--write &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Prepend the notes to a changelog file.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Recognised commit types map to sections in this order: <code>feat</code>, <code>fix</code>,{" "}
        <code>perf</code>, <code>refactor</code>, <code>docs</code>, <code>build</code>,{" "}
        <code>ci</code>, <code>test</code>, <code>style</code>, <code>chore</code>,{" "}
        <code>revert</code>. Merge commits are skipped. A non-conventional subject is omitted from
        the sections and reported on stderr, unless it carries a <code>BREAKING CHANGE</code>{" "}
        footer.
      </p>

      <h2 id="health">health</h2>
      <p>{commands[2]?.summary}</p>
      <Code language="shell">{`triagekit health --path . --md health.md --fail-under 75`}</Code>
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>--path &lt;dir&gt;</code>
            </td>
            <td>.</td>
            <td>Repository root.</td>
          </tr>
          <tr>
            <td>
              <code>--md &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Write the report as Markdown.</td>
          </tr>
          <tr>
            <td>
              <code>--json &lt;file&gt;</code>
            </td>
            <td>—</td>
            <td>Write the report as JSON.</td>
          </tr>
          <tr>
            <td>
              <code>--fail-under &lt;n&gt;</code>
            </td>
            <td>—</td>
            <td>Exit 3 when the score is below <code>n</code>.</td>
          </tr>
        </tbody>
      </table>
      <p>
        The eleven checks are: license, README, contributing guide, code of conduct, security
        policy, CI workflows, issue and PR templates, CODEOWNERS coverage, tests, changelog, and
        dependency automation. A pass is worth 1, a warning 0.5, a failure 0. The grade is A at 90+,
        B at 75+, C at 55+, D below that.
      </p>

      <h2 id="init">init</h2>
      <p>{commands[3]?.summary}</p>
      <Code language="shell">{`triagekit init          # refuses to overwrite
triagekit init --force  # overwrite`}</Code>

      <h2>Exit codes</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0</td>
            <td>Success.</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Runtime error: unreadable input, invalid config, git failure.</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Usage error: missing flag or unknown command.</td>
          </tr>
          <tr>
            <td>3</td>
            <td>
              Gate matched: <code>--fail-on</code> or <code>--fail-under</code> was triggered.
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
