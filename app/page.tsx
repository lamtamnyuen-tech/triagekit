import Link from "next/link";

const features = [
  {
    title: "Global Payment Orchestration",
    description:
      "Accept payments from anywhere in the world with support for credit cards, Alipay, WeChat Pay, and 50+ local payment methods through a single unified API powered by Stripe.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    title: "Intelligent Analytics",
    description:
      "Real-time dashboards and AI-powered insights to help you understand your business performance, customer behavior, and revenue trends at a glance.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Enterprise Security",
    description:
      "Bank-grade encryption, PCI DSS Level 1 compliance via Stripe, and advanced fraud detection powered by machine learning to keep your transactions and data safe.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Seamless Integrations",
    description:
      "Connect with Stripe, Shopify, WooCommerce, and 200+ platforms. Our open API and webhooks make integration effortless for developers of all skill levels.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
  {
    title: "Multi-Currency Support",
    description:
      "Process transactions in 135+ currencies with competitive exchange rates. Accept payments in CNY, USD, EUR, GBP, and settle in your preferred currency effortlessly.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Dedicated Support",
    description:
      "Our support team is available to help you with integration, troubleshooting, and optimizing your payment operations. We are committed to your success.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const stats = [
  { value: "10,000+", label: "Active Businesses" },
  { value: "$2B+", label: "Processed Annually" },
  { value: "50+", label: "Payment Methods" },
  { value: "135+", label: "Currencies Supported" },
];

const paymentMethods = ["Alipay", "WeChat Pay", "Visa", "Mastercard", "UnionPay", "PayPal"];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/50 to-blue-50">
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_30%,rgba(99,102,241,0.08),transparent)]" />
        <div className="absolute right-0 top-0 -z-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-gradient-to-br from-indigo-200/30 to-blue-200/30 blur-3xl" />
        <div className="absolute left-0 bottom-0 -z-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/4 rounded-full bg-gradient-to-tr from-blue-200/20 to-indigo-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-5 py-2 text-sm font-medium text-indigo-700 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              Now supporting Alipay &amp; WeChat Pay via Stripe
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Power Your{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Global Commerce
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 sm:text-xl">
              Beijixin provides enterprise-grade payment orchestration and cloud solutions. Accept
              payments globally with Stripe, Alipay, WeChat Pay, and 50+ methods — all through a
              single, powerful, and secure platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-xs font-medium text-zinc-500 backdrop-blur-sm"
                >
                  {method}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl hover:shadow-indigo-200 sm:w-auto"
              >
                Start Free Trial
              </Link>
              <Link
                href="/products"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-zinc-300 bg-white px-8 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md sm:w-auto"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-medium text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Everything you need to scale globally
            </h2>
            <p className="mt-4 text-lg text-zinc-500">
              A comprehensive platform designed to handle every aspect of your digital
              business — from payments to analytics and security.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-zinc-200 bg-white p-7 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-600 ring-1 ring-indigo-100">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to transform your business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
            Join thousands of businesses that trust Beijixin to power their global payment
            operations. Start your free trial today — no credit card required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-indigo-600 shadow-lg transition-all hover:bg-zinc-50 hover:shadow-xl sm:w-auto"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-indigo-300/60 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 sm:w-auto"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-400">
            Trusted by innovative companies worldwide
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {["TechCorp", "DataFlow", "NexaPay", "CloudBase", "ScaleUp", "InnovaTech"].map((name) => (
              <div key={name} className="text-xl font-bold text-zinc-300/70 transition-colors hover:text-zinc-400">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}