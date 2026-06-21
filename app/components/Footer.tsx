import Link from "next/link";

const footerLinks = {
  Product: [
    { href: "/products", label: "Features" },
    { href: "/products", label: "Pricing" },
    { href: "/products", label: "Integrations" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "Careers" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/privacy", label: "Cookie Policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-bold text-zinc-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-sm font-bold text-white shadow-sm">
                B
              </span>
              Beijixin
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Intelligent cloud solutions for global commerce. Empowering businesses with
              world-class payment orchestration and digital transformation tools.
            </p>
            <div className="mt-4 space-y-1 text-xs text-zinc-400">
              <p>71-75 Shelton Street, Covent Garden</p>
              <p>London, WC2H 9JQ, United Kingdom</p>
              <p className="mt-1">Contact: Jiahao Deng</p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-indigo-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-zinc-200/80 pt-6">
          <p className="text-center text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} Beijixin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}