import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - CloudNexus",
  description:
    "Get in touch with CloudNexus. Contact our sales, support, or general inquiries team. We are here to help with your cloud solutions and payment integration needs.",
};

export default function Contact() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-zinc-500">
            Have a question or want to learn more? We&apos;d love to hear from you.
            Reach out and our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">Email</h3>
            <p className="mt-2 text-sm text-zinc-500">General Inquiries</p>
            <a href="mailto:hello@cloudnexus.com" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              hello@cloudnexus.com
            </a>
            <p className="mt-3 text-sm text-zinc-500">Sales</p>
            <a href="mailto:sales@cloudnexus.com" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              sales@cloudnexus.com
            </a>
            <p className="mt-3 text-sm text-zinc-500">Support</p>
            <a href="mailto:support@cloudnexus.com" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              support@cloudnexus.com
            </a>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">Phone</h3>
            <p className="mt-2 text-sm text-zinc-500">US Office</p>
            <a href="tel:+14155550100" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              +1 (415) 555-0100
            </a>
            <p className="mt-3 text-sm text-zinc-500">UK Office</p>
            <a href="tel:+442070000000" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              +44 20 7000 0000
            </a>
            <p className="mt-3 text-sm text-zinc-500">APAC Office</p>
            <a href="tel:+6530000000" className="mt-1 block text-sm font-medium text-blue-600 hover:underline">
              +65 3000 0000
            </a>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="mt-4 font-semibold text-zinc-900">Headquarters</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              548 Market Street<br />
              Suite 42900<br />
              San Francisco, CA 94104<br />
              United States
            </p>
            <p className="mt-3 text-sm font-medium text-zinc-500">Business Hours</p>
            <p className="text-sm text-zinc-500">
              Monday - Friday<br />
              9:00 AM - 6:00 PM PST
            </p>
          </div>
        </div>

        <div className="mt-16 mx-auto max-w-2xl">
          <div className="rounded-xl border border-zinc-200 bg-white p-8">
            <h2 className="text-xl font-bold text-zinc-900">Send us a message</h2>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-zinc-700">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Your Company Ltd."
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-zinc-700">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">Select a topic</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="billing">Billing Question</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold text-white transition-all hover:bg-blue-700 sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}