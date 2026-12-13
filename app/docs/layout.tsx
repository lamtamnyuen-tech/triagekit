import Link from "next/link";

const sections = [
  {
    title: "Start",
    links: [
      { href: "/docs", label: "Getting started" },
      { href: "/docs/commands", label: "CLI reference" },
      { href: "/docs/configuration", label: "Configuration" },
      { href: "/docs/github-actions", label: "Automation" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { href: "https://github.com/lamtamnyuen-tech/triagekit", label: "Source" },
      { href: "https://github.com/lamtamnyuen-tech/triagekit/issues", label: "Issues" },
      { href: "https://github.com/lamtamnyuen-tech/triagekit/blob/main/CHANGELOG.md", label: "Changelog" },
    ],
  },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
        <aside className="hidden py-12 lg:block">
          <nav className="sticky top-24 space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {section.title}
                </p>
                <ul className="mt-3 space-y-1">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="block rounded-md px-2 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="block rounded-md px-2 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 py-12">
          <div className="mb-8 flex flex-wrap gap-2 lg:hidden">
            {sections[0]?.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <article className="prose-triagekit max-w-3xl">{children}</article>
        </div>
      </div>
    </div>
  );
}
