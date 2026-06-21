import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - CloudNexus",
  description:
    "CloudNexus Privacy Policy — learn how we collect, use, and protect your personal data in compliance with GDPR, CCPA, and global privacy regulations.",
};

export default function Privacy() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: June 21, 2026
        </p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-600">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">1. Introduction</h2>
            <p className="mt-3">
              CloudNexus Technologies Ltd. (&quot;CloudNexus,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              is committed to protecting your privacy. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you visit our
              website or use our services.
            </p>
            <p className="mt-3">
              By accessing or using our services, you agree to the collection and use of
              information in accordance with this policy. If you do not agree with this
              policy, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">2. Information We Collect</h2>
            <p className="mt-3 font-medium">Personal Information</p>
            <p className="mt-1">
              We may collect personally identifiable information that you voluntarily
              provide to us when you register for an account, fill out a form, or contact
              us. This may include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Name and email address</li>
              <li>Company name and business details</li>
              <li>Billing address and payment information</li>
              <li>Phone number</li>
              <li>Any other information you choose to provide</li>
            </ul>
            <p className="mt-3 font-medium">Automatically Collected Information</p>
            <p className="mt-1">
              When you access our services, we may automatically collect certain
              information about your device and usage, including:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>IP address and browser type</li>
              <li>Device information and operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring URLs and exit pages</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">3. How We Use Your Information</h2>
            <p className="mt-3">We use the collected information for the following purposes:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>To provide, operate, and maintain our services</li>
              <li>To process transactions and send related communications</li>
              <li>To improve, personalize, and expand our services</li>
              <li>To communicate with you about your account and our services</li>
              <li>To send marketing and promotional communications (with your consent)</li>
              <li>To detect, prevent, and address fraud and technical issues</li>
              <li>To comply with legal obligations and enforce our terms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">4. Data Sharing and Disclosure</h2>
            <p className="mt-3">
              We do not sell your personal information. We may share your information in
              the following circumstances:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>
                <strong>Service Providers:</strong> With third-party vendors who perform
                services on our behalf, including payment processing (such as Stripe),
                data analysis, email delivery, and hosting services.
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with a merger, sale of
                assets, financing, or acquisition of all or a portion of our business.
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law, court order, or
                governmental regulation, or to protect our rights, property, or safety.
              </li>
              <li>
                <strong>With Your Consent:</strong> We may share your information for any
                other purpose with your explicit consent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">5. Payment Processing</h2>
            <p className="mt-3">
              We use Stripe, Inc. (&quot;Stripe&quot;) as our primary payment processor. When you
              make a payment, your payment card information is transmitted directly to
              Stripe and is not stored on our servers. Stripe&apos;s use of your personal
              information is governed by their Privacy Policy, available at{" "}
              <a href="https://stripe.com/privacy" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">
                https://stripe.com/privacy
              </a>
              .
            </p>
            <p className="mt-3">
              We support multiple payment methods through Stripe, including credit cards,
              debit cards, Alipay, WeChat Pay, and other local payment methods. Each
              payment method may have its own data processing requirements as specified
              by the respective payment provider.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">6. Data Security</h2>
            <p className="mt-3">
              We implement appropriate technical and organizational security measures to
              protect your personal information against unauthorized access, alteration,
              disclosure, or destruction. These measures include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Encryption of data in transit (TLS 1.3) and at rest (AES-256)</li>
              <li>Regular security audits and penetration testing</li>
              <li>SOC 2 Type II certified infrastructure</li>
              <li>PCI DSS Level 1 compliance for payment processing</li>
              <li>Access controls and multi-factor authentication</li>
            </ul>
            <p className="mt-3">
              However, no method of transmission over the Internet or electronic storage
              is 100% secure. While we strive to protect your personal information, we
              cannot guarantee its absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">7. Data Retention</h2>
            <p className="mt-3">
              We retain your personal information for as long as necessary to fulfill the
              purposes outlined in this Privacy Policy, unless a longer retention period
              is required or permitted by law. When we no longer need your information,
              we will securely delete or anonymize it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">8. Your Rights</h2>
            <p className="mt-3">
              Depending on your jurisdiction, you may have the following rights regarding
              your personal information:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>
                <strong>Access:</strong> Request a copy of the personal data we hold about you.
              </li>
              <li>
                <strong>Rectification:</strong> Request correction of inaccurate personal data.
              </li>
              <li>
                <strong>Erasure:</strong> Request deletion of your personal data (&quot;right to be forgotten&quot;).
              </li>
              <li>
                <strong>Portability:</strong> Request transfer of your data to another service provider.
              </li>
              <li>
                <strong>Objection:</strong> Object to processing of your personal data for direct marketing.
              </li>
              <li>
                <strong>Restriction:</strong> Request restriction of processing under certain circumstances.
              </li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:privacy@cloudnexus.com" className="text-blue-600 underline">
                privacy@cloudnexus.com
              </a>
              . We will respond to your request within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">9. Cookies and Tracking</h2>
            <p className="mt-3">
              We use cookies and similar tracking technologies to enhance your experience
              on our website. Cookies are small data files stored on your device. You can
              control cookie preferences through your browser settings. We use the
              following types of cookies:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Essential Cookies:</strong> Required for the website to function properly.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our site.</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences and settings.</li>
              <li><strong>Marketing Cookies:</strong> Track your activity to deliver relevant advertisements.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">10. International Data Transfers</h2>
            <p className="mt-3">
              Your information may be transferred to and processed in countries other than
              your country of residence. We ensure that appropriate safeguards are in place,
              including Standard Contractual Clauses (SCCs) and adequacy decisions, to
              protect your data in accordance with applicable data protection laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">11. Children&apos;s Privacy</h2>
            <p className="mt-3">
              Our services are not intended for individuals under the age of 18. We do not
              knowingly collect personal information from children. If we become aware that
              a child has provided us with personal information, we will take steps to
              delete such information promptly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">12. Changes to This Policy</h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time. We will notify you of
              any changes by posting the new Privacy Policy on this page and updating the
              &quot;Last updated&quot; date. We encourage you to review this Privacy Policy
              periodically for any changes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">13. Contact Us</h2>
            <p className="mt-3">
              If you have any questions or concerns about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="mt-3 space-y-1">
              <p><strong>CloudNexus Technologies Ltd.</strong></p>
              <p>548 Market Street, Suite 42900</p>
              <p>San Francisco, CA 94104</p>
              <p>United States</p>
              <p className="mt-2">
                Email:{" "}
                <a href="mailto:privacy@cloudnexus.com" className="text-blue-600 underline">
                  privacy@cloudnexus.com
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