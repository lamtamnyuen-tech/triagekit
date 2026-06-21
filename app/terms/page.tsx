import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - CloudNexus",
  description:
    "CloudNexus Terms of Service — read the terms and conditions governing the use of our platform, payment services, and cloud solutions.",
};

export default function Terms() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: June 21, 2026
        </p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-600">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing or using the CloudNexus platform, website, APIs, and related
              services (collectively, the &quot;Services&quot;), you agree to be bound by these
              Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not
              access or use the Services.
            </p>
            <p className="mt-3">
              These Terms constitute a legally binding agreement between you
              (&quot;Customer,&quot; &quot;you,&quot; or &quot;your&quot;) and CloudNexus Technologies Ltd.
              (&quot;CloudNexus,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">2. Description of Services</h2>
            <p className="mt-3">
              CloudNexus provides cloud-based software solutions including payment
              orchestration, analytics, fraud detection, and API integration services.
              We facilitate payment processing through third-party payment processors,
              including Stripe, Inc. We are not a bank, payment institution, or money
              services business.
            </p>
            <p className="mt-3">
              Our Services enable you to accept payments from your customers through
              various payment methods, including but not limited to credit cards, debit
              cards, Alipay, WeChat Pay, and other local payment methods supported by
              our third-party payment processors.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">3. Account Registration</h2>
            <p className="mt-3">
              To access certain features of the Services, you must register for an account.
              You agree to provide accurate, current, and complete information during the
              registration process and to update such information as necessary. You are
              responsible for maintaining the confidentiality of your account credentials
              and for all activities that occur under your account.
            </p>
            <p className="mt-3">
              You must be at least 18 years old and have the legal capacity to enter into
              these Terms. If you are registering on behalf of a business or organization,
              you represent that you have the authority to bind that entity to these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">4. Fees and Payment</h2>
            <p className="mt-3">
              Fees for the Services are set forth in your order form or subscription
              agreement. All fees are quoted in US Dollars (USD) unless otherwise stated.
              You agree to pay all fees in accordance with the applicable billing terms.
            </p>
            <p className="mt-3">
              Payment processing fees charged by third-party payment processors (such as
              Stripe) are separate from our service fees and are subject to the terms and
              conditions of the respective payment processor. We are not responsible for
              any fees, charges, or exchange rates applied by third-party payment processors
              or financial institutions.
            </p>
            <p className="mt-3">
              All fees are non-refundable except as expressly set forth in these Terms or
              as required by applicable law. We reserve the right to change our fees upon
              30 days&apos; advance notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">5. Acceptable Use</h2>
            <p className="mt-3">
              You agree not to use the Services for any unlawful purpose or in violation
              of these Terms. Prohibited activities include, but are not limited to:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Processing transactions for illegal goods or services</li>
              <li>Engaging in fraudulent, deceptive, or misleading activities</li>
              <li>Violating any applicable laws, regulations, or third-party rights</li>
              <li>Interfering with or disrupting the integrity of the Services</li>
              <li>Attempting to gain unauthorized access to our systems or accounts</li>
              <li>Using the Services for money laundering or terrorist financing</li>
              <li>Reselling or redistributing the Services without authorization</li>
            </ul>
            <p className="mt-3">
              We reserve the right to suspend or terminate your access to the Services
              if we determine, in our sole discretion, that you have violated these
              acceptable use restrictions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">6. Payment Processing Terms</h2>
            <p className="mt-3">
              When you use our payment processing features, you agree to comply with the
              terms and conditions of our third-party payment processors, including Stripe&apos;s
              Connected Account Agreement available at{" "}
              <a href="https://stripe.com/legal/connect-account" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">
                https://stripe.com/legal/connect-account
              </a>
              .
            </p>
            <p className="mt-3">
              You are solely responsible for:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Ensuring compliance with payment network rules and regulations</li>
              <li>Handling customer disputes, chargebacks, and refunds</li>
              <li>Paying any applicable fees, fines, or penalties imposed by payment networks</li>
              <li>Maintaining appropriate records of all transactions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">7. Intellectual Property</h2>
            <p className="mt-3">
              All intellectual property rights in the Services, including software, code,
              documentation, designs, trademarks, and content, are owned by CloudNexus or
              our licensors. These Terms do not grant you any right, title, or interest in
              our intellectual property except for the limited right to use the Services
              as set forth herein.
            </p>
            <p className="mt-3">
              You retain ownership of all data and content you upload to the Services
              (&quot;Customer Data&quot;). By using the Services, you grant us a limited license to
              use Customer Data solely for the purpose of providing the Services to you.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">8. Limitation of Liability</h2>
            <p className="mt-3">
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, CLOUDNEXUS SHALL NOT BE
              LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
              DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, OR
              GOODWILL, ARISING OUT OF OR IN CONNECTION WITH THESE TERMS OR THE SERVICES.
            </p>
            <p className="mt-3">
              OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF THESE TERMS SHALL NOT
              EXCEED THE AMOUNT PAID BY YOU TO CLOUDNEXUS IN THE TWELVE (12) MONTHS
              PRECEDING THE EVENT GIVING RISE TO THE CLAIM.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">9. Disclaimer of Warranties</h2>
            <p className="mt-3">
              THE SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT ANY
              WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT
              THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
            </p>
            <p className="mt-3">
              We are not responsible for the actions or omissions of third-party payment
              processors, financial institutions, or other service providers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">10. Indemnification</h2>
            <p className="mt-3">
              You agree to indemnify, defend, and hold harmless CloudNexus and its
              officers, directors, employees, and agents from and against any claims,
              liabilities, damages, losses, and expenses arising out of or in connection
              with your use of the Services, your violation of these Terms, or your
              violation of any third-party rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">11. Termination</h2>
            <p className="mt-3">
              Either party may terminate these Terms by providing 30 days&apos; written notice.
              We may immediately suspend or terminate your access to the Services if you
              breach these Terms, if we are required to do so by law, or if we discontinue
              the Services.
            </p>
            <p className="mt-3">
              Upon termination, your right to access the Services will cease immediately.
              Provisions that by their nature should survive termination, including
              payment obligations, limitation of liability, and indemnification, shall
              survive.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">12. Governing Law</h2>
            <p className="mt-3">
              These Terms shall be governed by and construed in accordance with the laws
              of the State of California, without regard to its conflict of law principles.
              Any dispute arising out of these Terms shall be resolved exclusively in the
              state or federal courts located in San Francisco County, California.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">13. Changes to Terms</h2>
            <p className="mt-3">
              We reserve the right to modify these Terms at any time. We will notify you
              of material changes by posting the updated Terms on our website and updating
              the &quot;Last updated&quot; date. Your continued use of the Services after any
              changes constitutes your acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">14. Contact Information</h2>
            <p className="mt-3">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="mt-3 space-y-1">
              <p><strong>CloudNexus Technologies Ltd.</strong></p>
              <p>548 Market Street, Suite 42900</p>
              <p>San Francisco, CA 94104</p>
              <p>United States</p>
              <p className="mt-2">
                Email:{" "}
                <a href="mailto:legal@cloudnexus.com" className="text-blue-600 underline">
                  legal@cloudnexus.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href="tel:+14155550100" className="text-blue-600 underline">
                  +1 (415) 555-0100
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}