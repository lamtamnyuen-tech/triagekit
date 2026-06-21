import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us - Beijixin",
  description:
    "Learn about Beijixin — our mission, team, and commitment to providing world-class cloud solutions and payment orchestration for businesses worldwide.",
};

const values = [
  {
    title: "Customer First",
    description:
      "Every decision we make starts with our customers. We are dedicated to delivering solutions that drive real business value and measurable results.",
  },
  {
    title: "Innovation",
    description:
      "We continuously invest in cutting-edge technology to stay ahead of industry trends and provide our customers with the most advanced tools available.",
  },
  {
    title: "Security & Compliance",
    description:
      "We maintain the highest standards of security and compliance, working with PCI DSS Level 1 certified payment processors and adhering to UK GDPR requirements.",
  },
  {
    title: "Global Mindset",
    description:
      "With support for 50+ payment methods and 135+ currencies, we empower businesses to operate seamlessly across borders and reach customers worldwide.",
  },
];

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/50 to-blue-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              About Beijixin
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              We are on a mission to simplify global commerce by providing intelligent,
              secure, and scalable cloud solutions that empower businesses of all sizes
              to thrive in the digital economy.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-zinc-900">Our Story</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-zinc-600">
              <p>
                Beijixin was founded with a clear vision: to make global payment processing
                simple, secure, and accessible for businesses of all sizes. Our team
                recognized the challenges businesses face when trying to scale their digital
                operations globally — fragmented payment systems, complex compliance
                requirements, and disjointed analytics tools were holding companies back.
              </p>
              <p>
                Today, our platform processes over $2 billion in transactions annually,
                supporting everything from credit card payments to Alipay, WeChat Pay, and
                dozens of local payment methods through our partnership with Stripe. We serve
                over 10,000 businesses across 50+ countries.
              </p>
              <p>
                Our registered office is located at 71-75 Shelton Street, Covent Garden,
                London, WC2H 9JQ, United Kingdom. We operate with a distributed team of
                engineers, product specialists, and customer success professionals dedicated
                to helping our customers succeed in the global marketplace.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-zinc-900">Our Values</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-zinc-200 bg-white p-7 transition-shadow hover:shadow-md">
                <h3 className="text-lg font-semibold text-zinc-900">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Want to learn more?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
            Get in touch with our team to discuss how Beijixin can help your business
            scale globally with intelligent payment solutions.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-indigo-600 shadow-lg transition-all hover:bg-zinc-50"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}