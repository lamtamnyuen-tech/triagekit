import Link from "next/link";
import Code from "./components/Code";

const repoUrl = "https://github.com/lamtamnyuen-tech/triagekit";

const capabilities = [
  {
    title: "Classify and prioritize",
    body: "Every item gets a type, a P0–P3 priority and the exact reasons behind both. Rules are keyword, label and title based, so the output is explainable instead of a black box.",
    meta: "triage",
  },
  {
    title: "Group duplicate reports",
    body: "TF-IDF cosine similarity with CJK bigrams finds the same bug reported three times in two languages. Duplicates inherit the canonical triage and come with a close command.",
    meta: "triage",
  },
  {
    title: "Find what is stuck",
    body: "Stale items, reports waiting on the reporter, and items blocked on a decision are separated from the real queue, each with the reason and the number of idle days.",
    meta: "triage",
  },
  {
    title: "Draft release notes",
    body: "Conventional Commits become grouped notes with scopes, issue references and breaking-change warnings. Commit links are added when you pass a repo URL.",
    meta: "release-notes",
  },
  {
    title: "Audit maintenance hygiene",
    body: "Eleven checks cover license, CI, issue templates, CODEOWNERS coverage, tests, security policy and dependency automation, scored 0–100 with a fix hint for each gap.",
    meta: "health",
  },
  {
    title: "Gate CI on the queue",
    body: "--fail-on p0, security, stale or duplicate turns the digest into an exit code, so a scheduled job can block on an untouched security report.",
    meta: "ci",
  },
];

const transcript = `  triagekit · 10 open · 2 need attention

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

  Duplicates (1)
   P2 #431 Infinite reconnect loop after laptop resume 8d`;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(16,185,129,0.09),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              v0.1.0 · MIT · zero runtime dependencies
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
              Triage the queue,
              <br className="hidden sm:block" /> not the vibes.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
              triagekit reads the JSON your <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[15px]">gh</code>{" "}
              CLI already exports and turns it into a prioritized, deduplicated digest: what needs
              you today, what is waiting on a reporter, what can be closed, and what to label.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/docs"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 sm:w-auto"
              >
                Read the docs
              </Link>
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-zinc-300 px-6 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 sm:w-auto"
              >
                Star on GitHub
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              No token, no network calls, no telemetry. Your queue never leaves the machine.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            <Code dark title="one command, one digest" language="terminal">
              {transcript}
            </Code>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
                Maintainers do not need another dashboard
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                The bottleneck is rarely the code. It is the thirty open reports that all sound
                urgent, three of which describe the same crash, and two that cannot be reproduced.
                triagekit applies the same rules a careful maintainer would, consistently, in one
                pass.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                {[
                  "Runs offline on a JSON export you already have",
                  "Explains every score instead of hiding it in a model",
                  "Works for English and Chinese issue text",
                ].map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <svg
                      className="mt-0.5 h-4 w-4 flex-none text-emerald-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <Code title="quick start" language="shell">
              {`# 1. export the queue you already look at
gh issue list --state open --limit 500 \\
  --json number,title,body,labels,author,createdAt,updatedAt,comments > issues.json

# 2. get a decision list
triagekit triage --input issues.json --md digest.md

# 3. optionally gate CI on the result
triagekit triage --input issues.json --fail-on security`}
            </Code>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
            What it actually does
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-600">
            Four commands, one small surface area. Everything is deterministic and testable, which
            is why the repository ships with a test suite instead of a demo video.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-emerald-300"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
                  {capability.meta}
                </div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">{capability.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{capability.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-950 py-16 text-zinc-300 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white">
                Small enough to read in an afternoon
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                About 2,700 lines of TypeScript and 900 lines of tests, no runtime dependencies, no
                hidden network calls. If a rule misfires you can read the function that produced it,
                change the config, and move on.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-6">
                {[
                  ["0", "runtime dependencies"],
                  ["4", "commands"],
                  ["82", "tests"],
                  ["MIT", "license"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-2xl font-semibold text-white">{value}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Code dark title="install from source" language="shell">
              {`# run without cloning anything
npx --yes github:lamtamnyuen-tech/triagekit --version

# or work on it locally
git clone ${repoUrl}.git
cd triagekit
npm install
npm test

# verify your own repository's hygiene
node dist/src/cli.js health`}
            </Code>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Start with the queue you already have
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-zinc-600">
            The example in the docs is a real export. Run it against your own repository in under a
            minute.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/docs"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-emerald-700 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
            >
              Getting started
            </Link>
            <Link
              href="/docs/github-actions"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 px-6 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Automate it in CI
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
