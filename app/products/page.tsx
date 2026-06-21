import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products - Beijixin",
  description:
    "Explore Beijixin products including payment orchestration, analytics dashboards, fraud detection, and API integrations for global businesses.",
};

const products = [
  {
    name: "Payment Orchestration",
    price: "Starting at $99/month",
    description:
      "Unify all your payment processing through a single API. Accept credit cards, Alipay, WeChat Pay, bank transfers, and 50+ local payment methods worldwide via Stripe.",
    features: [
      "Stripe, Alipay, WeChat Pay integration",
      "135+ currency support",
      "Smart routing for highest authorization rates",
      "Automatic retry logic for failed payments",
      "Real-time transaction monitoring",
      "PCI DSS Level 1 compliant via Stripe",
    ],
    highlight: true,
  },
  {
    name: "Analytics Suite",
    price: "Starting at $49/month",
    description:
      "AI-powered dashboards and reports that give you complete visibility into your business performance, customer behavior, and revenue metrics.",
    features: [
      "Real-time revenue dashboards",
      "Customer segmentation & cohort analysis",
      "Churn prediction & early warning",
      "Custom report builder",
      "Automated scheduled exports",
      "Team collaboration features",
    ],
    highlight: false,
  },
  {
    name: "Fraud Shield",
    price: "Starting at $79/month",
    description:
      "Advanced fraud detection and prevention system powered by machine learning. Protect your business from chargebacks and fraudulent transactions.",
    features: [
      "ML-powered risk scoring",
      "Custom rule engine",
      "Real-time transaction screening",
      "Chargeback prevention tools",
      "Device fingerprinting",
      "Velocity checks & IP analysis",
    ],
    highlight: false,
  },
  {
    name: "API Platform",
    price: "Pay as you go",
    description:
      "Developer-friendly REST APIs and SDKs with comprehensive documentation. Build custom integrations and extend Beijixin to fit your exact needs.",
    features: [
      "REST & GraphQL APIs",
      "SDKs for Python, Node.js, Java, Go",
      "Webhook infrastructure",
      "Sandbox testing environment",
      "Rate limiting & throttling",
      "99.99% uptime SLA",
    ],
    highlight: false,
  },
];

export default function Products() {
  return (
    <>
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/50 to-blue-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Our Products
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              A complete suite of tools designed to power every aspect of your digital
              business — from payment processing to analytics and security.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.name}
                className={`rounded-2xl border p-8 transition-all hover:shadow-md ${
                  product.highlight
                    ? "border-indigo-300 bg-gradient-to-br from-indigo-50/50 to-blue-50/50 ring-1 ring-indigo-200"
                    : "border-zinc-200 bg-white"
                }`}
              >
                {product.highlight && (
                  <span className="mb-3 inline-block rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-1 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-zinc-900">{product.name}</h3>
                <p className="mt-1 text-sm font-semibold text-indigo-600">{product.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600">{product.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-600">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-zinc-900">Need a custom solution?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-500">
            Our team can build tailored integrations to meet your specific business
            requirements. Get in touch to discuss your needs.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:from-indigo-700 hover:to-blue-700"
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </>
  );
}