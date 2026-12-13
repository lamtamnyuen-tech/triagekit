import Link from "next/link";

const footerLinks = [
  {
    title: "Documentation",
    links: [
      { href: "/docs", label: "Getting started" },
      { href: "/docs/commands", label: "CLI reference" },
      { href: "/docs/configuration", label: "Configuration" },
      { href: "/docs/github-actions", label: "Automation" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "https://github.com/lamtamnyuen-tech/triagekit", label: "GitHub" },
      { href: "https://github.com/lamtamnyuen-tech/triagekit/blob/main/CHANGELOG.md", label: "Changelog" },
      { href: "https://github.com/lamtamnyuen-tech/triagekit/blob/main/CONTRIBUTING.md", label: "Contributing" },
      { href: "https://github.com/lamtamnyuen-tech/triagekit/blob/main/SECURITY.md", label: "Security" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold text-zinc-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 font-mono text-[11px] font-bold text-emerald-300">
                tk
              </span>
              triagekit
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
              A zero-dependency CLI that turns an issue and PR queue into a prioritized,
              deduplicated digest. Built for maintainers who would rather fix code than sort
              backlog.
            </p>
            <p className="mt-4 font-mono text-xs text-zinc-400">MIT licensed · Node.js 20+</p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-zinc-500 transition-colors hover:text-emerald-700"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-zinc-500 transition-colors hover:text-emerald-700"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6">
          <p className="text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} triagekit contributors · Built in the open
          </p>
        </div>
      </div>
    </footer>
  );
}
