# Security policy

## Supported versions

triagekit is in early development: fixes land on `main` and in the latest release. Until `1.0.0`,
only the most recent version receives security fixes.

## Reporting a vulnerability

Please **do not open a public issue**. Use GitHub's private reporting:

1. Open the **Security** tab of this repository.
2. Choose **Report a vulnerability**.
3. Include the version, a minimal reproduction, and the impact you believe it has.

You can expect an acknowledgement within seven days and a decision on severity and next steps
after that. Credit is given in the release notes unless you ask otherwise.

## Threat model

triagekit is a local, offline CLI. It does not call the GitHub API, does not handle credentials, and
does not send data anywhere. That removes most of the usual attack surface, but the following
inputs are still treated as untrusted:

| Input | Risk | Mitigation |
| --- | --- | --- |
| Queue JSON from `gh` | Malformed or hostile values | Parsed and validated; missing fields fall back to defaults |
| Config file | ReDoS via a malicious regular expression | Expressions are compiled at load time; the tool is single-user and offline |
| Markdown digest | Injection into a rendered document | Table cells escape pipes and newlines |
| Git history | Untrusted commit subjects | Treated as text, escaped when rendered |

Out of scope:

- Vulnerabilities in Node.js itself, or in `gh`.
- Anything that requires an attacker to already control the machine running the CLI.
- Social-engineering of maintainers.

## Dependencies

There are no runtime dependencies. The development dependencies are limited to TypeScript, ESLint
and Next.js for the documentation site, and they are kept current with Dependabot pull requests.
