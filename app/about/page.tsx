import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us - CloudNexus",
  description:
    "Learn about CloudNexus — our mission, team, and commitment to providing world-class cloud solutions and payment orchestration for businesses worldwide.",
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
      "We maintain the highest standards of security, holding SOC 2 Type II and PCI DSS Level 1 certifications to protect your data and transactions.",
  },
  {
    title: "Global Mindset",
    description:
      "With support for 50+ payment methods and 135+ currencies, we empower businesses to operate seamlessly across borders and reach customers worldwide.",
  },
];

const team = [
  { name: "Alex Chen", role: "CEO & Co-Founder", bio: "Former VP of Engineering at a Fortune 500 fintech company with 15+ years in cloud infrastructure." },
  { name: "Sarah Johnson", role: "CTO & Co-Founder", bio: "Previously led platform engineering at Stripe, specializing in payment systems and API design." },
  { name: "Marcus Williams", role: "Head of Product", bio: "10+ years of product management experience at leading SaaS companies including Shopify and Square." },
  { name: "Emily Zhang", role: "VP of Engineering", bio: "Ex-Amazon AWS engineer with deep expertise in distributed systems and cloud architecture." },
];

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-br from-zinc-50 via-blue-50 to-indigo-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              About CloudNexus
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
            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed">
              <p>
                CloudNexus was founded in 2020 by Alex Chen and Sarah Johnson, two
                industry veterans who saw firsthand the challenges businesses face when
                trying to scale their digital operations globally. Fragmented payment
                systems, complex compliance requirements, and disjointed analytics tools
                were holding companies back from reaching their full potential.
              </p>
              <p>
                What started as a simple payment orchestration tool has grown into a
                comprehensive platform trusted by over 10,000 businesses across 50+
                countries. Our platform now processes over $2 billion in transactions
                annually, supporting everything from credit card payments to Alipay,
                WeChat Pay, and dozens of local payment methods.
              </p>
              <p>
                Headquartered in San Francisco with offices in London, Singapore, and
                Tokyo, our team of 200+ engineers, product specialists, and customer
                success professionals works tirelessly to help our customers succeed
                in the global marketplace.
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
              <div key={v.title} className="rounded-xl border border-zinc-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-zinc-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-zinc-900">Leadership Team</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold text-zinc-900">{member.name}</h3>
                <p className="text-sm text-blue-600">{member.role}</p>
                <p className="mt-2 text-sm text-zinc-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Join our team</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            We are always looking for talented individuals who are passionate about
            building the future of global commerce.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-sm font-semibold text-blue-600 transition-all hover:bg-zinc-50"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}