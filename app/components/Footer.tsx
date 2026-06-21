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
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-zinc-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white">
                CN
              </span>
              CloudNexus
            </Link>
            <p className="mt-3 text-sm text-zinc-500">
              Empowering businesses with intelligent cloud solutions for the digital age.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6">
          <p className="text-center text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} CloudNexus Technologies Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}