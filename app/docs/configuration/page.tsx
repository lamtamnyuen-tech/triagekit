import type { Metadata } from "next";
import Code from "../../components/Code";

export const metadata: Metadata = {
  title: "Configuration",
  description:
    "Configure triagekit thresholds, ignored bots and label routing rules with a single JSON file.",
};

export default function Configuration() {
  return (
    <>
      <h1>Configuration</h1>
      <p>
        Everything has a sensible default, so configuration is optional. When present,{" "}
        <code>triagekit.config.json</code> in the working directory is picked up automatically;
        pass <code>--config &lt;path&gt;</code> to use a different file.
      </p>
      <p>
        <code>triagekit init</code> writes a starter file. An invalid file fails fast with the exact
        key and reason instead of silently falling back to defaults.
      </p>

      <h2>Full example</h2>
      <Code title="triagekit.config.json" language="json">{`{
  "staleDays": 30,
  "needsInfoDays": 7,
  "duplicateThreshold": 0.5,
  "relatedThreshold": 0.35,
  "prefix": { "type": "type:", "priority": "priority:" },
  "ignore": {
    "labels": ["wontfix", "duplicate", "invalid", "stale"],
    "authors": ["dependabot[bot]", "renovate[bot]", "github-actions[bot]"]
  },
  "rules": [
    {
      "name": "Windows area",
      "match": { "title": "windows|win32" },
      "addLabels": ["area:windows"]
    },
    {
      "name": "Packaging bug",
      "match": { "title": "install|npm|pip|brew", "label": "bug" },
      "addLabels": ["area:packaging"]
    },
    {
      "name": "Payment path is critical",
      "match": { "label": "payments" },
      "priority": "P1",
      "addLabels": ["triage:urgent"]
    }
  ]
}`}</Code>
      <p>
        <code>title</code> and <code>body</code> accept any JavaScript regular expression, so{" "}
        <code>&quot;^(fix|feat)&quot;</code> or <code>&quot;win(dows)?&quot;</code> work too. The
        expressions are compiled at load time, and a malformed one is reported with its rule index
        rather than failing later.
      </p>

      <h2>Keys</h2>
      <table>
        <thead>
          <tr>
            <th>Key</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>staleDays</code>
            </td>
            <td>30</td>
            <td>
              Days without activity before an item is reported as stale. Pinned and security items
              are exempt.
            </td>
          </tr>
          <tr>
            <td>
              <code>needsInfoDays</code>
            </td>
            <td>7</td>
            <td>
              Days without activity before an incomplete bug report is reported as waiting on the
              reporter.
            </td>
          </tr>
          <tr>
            <td>
              <code>duplicateThreshold</code>
            </td>
            <td>0.5</td>
            <td>Cosine similarity at which two items become a duplicate cluster.</td>
          </tr>
          <tr>
            <td>
              <code>relatedThreshold</code>
            </td>
            <td>0.35</td>
            <td>
              Lower bound for the &quot;possibly related&quot; list. Must not exceed{" "}
              <code>duplicateThreshold</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>prefix.type</code>
            </td>
            <td>
              <code>type:</code>
            </td>
            <td>Prefix for suggested type labels.</td>
          </tr>
          <tr>
            <td>
              <code>prefix.priority</code>
            </td>
            <td>
              <code>priority:</code>
            </td>
            <td>Prefix for suggested priority labels.</td>
          </tr>
          <tr>
            <td>
              <code>ignore.labels</code>
            </td>
            <td>wontfix, duplicate, invalid, stale</td>
            <td>Items with these labels are counted but not triaged.</td>
          </tr>
          <tr>
            <td>
              <code>ignore.authors</code>
            </td>
            <td>dependabot, renovate, github-actions</td>
            <td>Bot accounts are skipped by login, case-insensitive.</td>
          </tr>
          <tr>
            <td>
              <code>rules</code>
            </td>
            <td>
              <code>[]</code>
            </td>
            <td>Custom label routing and priority overrides.</td>
          </tr>
        </tbody>
      </table>

      <h2>Rules</h2>
      <p>
        A rule applies when every condition in <code>match</code> holds. <code>title</code> and{" "}
        <code>body</code> are case-insensitive regular expressions, <code>label</code> and{" "}
        <code>author</code> are exact matches (label matching is case-insensitive).
      </p>
      <table>
        <thead>
          <tr>
            <th>Rule key</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>type</code>
            </td>
            <td>Overrides the detected type.</td>
          </tr>
          <tr>
            <td>
              <code>priority</code>
            </td>
            <td>Overrides the computed priority entirely.</td>
          </tr>
          <tr>
            <td>
              <code>addLabels</code>
            </td>
            <td>Appends to the suggested labels (duplicates removed).</td>
          </tr>
        </tbody>
      </table>
      <p>
        Rules are evaluated in order. For <code>type</code> and <code>priority</code> the last
        matching rule wins; labels accumulate. A rule with only <code>match</code> and no effect is
        rejected at load time, because it can only ever be a typo.
      </p>

      <h3>Common patterns</h3>
      <Code title="route by path mentioned in the title" language="json">{`{
  "rules": [
    { "match": { "title": "/api|/v1|endpoint" }, "addLabels": ["area:api"] },
    { "match": { "title": "docker|container|image" }, "addLabels": ["area:docker"] },
    { "match": { "label": "good first issue" }, "addLabels": ["mentor:wanted"] }
  ]
}`}</Code>

      <h3>Tuning advice</h3>
      <ul>
        <li>
          Short, terse titles pull similarity down. If duplicates are missed, drop{" "}
          <code>duplicateThreshold</code> to <code>0.42</code> and skim the &quot;possibly
          related&quot; list for a week before lowering it further.
        </li>
        <li>
          On a young project, 30 days is aggressive. Set <code>staleDays</code> to 45–60 so the
          stale bucket stays believable.
        </li>
        <li>
          If every report is marked <code>needs-info</code>, the issue template is doing its job
          badly. Fix the template, then relax <code>needsInfoDays</code>.
        </li>
      </ul>
    </>
  );
}
