import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Beijixin",
  description:
    "Beijixin Privacy Policy — learn how we collect, use, and protect your personal data in compliance with the UK Data Protection Act 2018, UK GDPR, and PECR.",
};

export default function Privacy() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: June 21, 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-600">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">1. Introduction</h2>
            <p className="mt-3">
              Beijixin (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting and respecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your personal data
              when you visit our website beijixin.org or use our services.
            </p>
            <p className="mt-3">
              This policy is issued in accordance with the UK General Data Protection Regulation
              (UK GDPR), the UK Data Protection Act 2018, and the Privacy and Electronic Communications
              Regulations (PECR). It sets out the basis on which any personal data we collect from you,
              or that you provide to us, will be processed by us.
            </p>
            <p className="mt-3">
              For the purposes of the UK GDPR, we are the data controller. Our registered office is at
              71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">2. Information We Collect</h2>
            <p className="mt-3 font-medium">Personal Data You Provide</p>
            <p className="mt-1">
              We may collect and process the following categories of personal data about you:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Identity Data:</strong> Name, username, or similar identifier.</li>
              <li><strong>Contact Data:</strong> Email address, phone number, and postal address.</li>
              <li><strong>Transaction Data:</strong> Details about payments to and from you, and other details of services you have purchased from us.</li>
              <li><strong>Financial Data:</strong> Payment card details, bank account information (processed securely by our payment processor Stripe — we do not store full card details).</li>
              <li><strong>Profile Data:</strong> Your username and password, preferences, feedback, and survey responses.</li>
              <li><strong>Marketing and Communications Data:</strong> Your preferences in receiving marketing from us and your communication preferences.</li>
            </ul>
            <p className="mt-3 font-medium">Automatically Collected Data</p>
            <p className="mt-1">
              When you access our website, we may automatically collect:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Technical Data:</strong> Internet Protocol (IP) address, browser type and version, time zone setting, browser plug-in types, operating system, and device information.</li>
              <li><strong>Usage Data:</strong> Information about how you use our website, including pages visited, time spent, clickstream data, and navigation paths.</li>
              <li><strong>Cookie Data:</strong> Data collected through cookies and similar tracking technologies (see Section 9).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">3. Legal Basis for Processing</h2>
            <p className="mt-3">
              Under the UK GDPR, we rely on the following lawful bases for processing your personal data:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Contractual Necessity:</strong> Processing necessary to perform a contract with you or to take steps at your request before entering into a contract (Article 6(1)(b)).</li>
              <li><strong>Legitimate Interests:</strong> Processing necessary for our legitimate interests, provided these are not overridden by your rights and interests (Article 6(1)(f)).</li>
              <li><strong>Legal Obligation:</strong> Processing necessary for compliance with a legal obligation to which we are subject (Article 6(1)(c)).</li>
              <li><strong>Consent:</strong> Processing based on your explicit consent, which you may withdraw at any time (Article 6(1)(a)).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">4. How We Use Your Information</h2>
            <p className="mt-3">We use your personal data for the following purposes:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>To register you as a new customer and provide our services to you.</li>
              <li>To process and deliver your orders, including managing payments, fees, and charges.</li>
              <li>To manage our relationship with you, including notifying you about changes to our terms or privacy policy.</li>
              <li>To administer and protect our business and this website (including troubleshooting, data analysis, testing, system maintenance, and security).</li>
              <li>To deliver relevant website content and measure the effectiveness of our communications.</li>
              <li>To use data analytics to improve our website, services, marketing, and customer experiences.</li>
              <li>To make suggestions and recommendations about goods or services that may interest you, where you have consented to receive such communications.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">5. Data Sharing and Disclosure</h2>
            <p className="mt-3">
              We do not sell your personal data. We may share your personal data with the following categories of recipients:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>
                <strong>Service Providers:</strong> Third-party vendors who perform services on our behalf, including:
                <ul className="mt-1 list-circle pl-5 space-y-1">
                  <li>Stripe, Inc. for payment processing (see Stripe&apos;s Privacy Policy at{" "}
                    <a href="https://stripe.com/gb/privacy" className="text-indigo-600 underline" target="_blank" rel="noopener noreferrer">stripe.com/gb/privacy</a>)
                  </li>
                  <li>Cloud hosting and infrastructure providers</li>
                  <li>Email delivery and communication services</li>
                  <li>Analytics and data processing services</li>
                </ul>
              </li>
              <li>
                <strong>Professional Advisers:</strong> Including lawyers, bankers, auditors, and insurers where reasonably necessary.
              </li>
              <li>
                <strong>Legal and Regulatory Authorities:</strong> When required by applicable law, court order, or governmental regulation, including HM Revenue &amp; Customs and the Information Commissioner&apos;s Office (ICO).
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger, acquisition, reorganization, or sale of assets, your data may be transferred as part of that transaction.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">6. Payment Processing</h2>
            <p className="mt-3">
              We use Stripe, Inc. as our primary payment processor. We also support payments via Alipay,
              WeChat Pay, and other payment methods available through Stripe. When you make a payment, your
              payment card information is collected and processed directly by Stripe in accordance with the
              Payment Card Industry Data Security Standard (PCI DSS). We do not store or have access to
              your full payment card details.
            </p>
            <p className="mt-3">
              Stripe&apos;s processing of your personal data is governed by their own Privacy Policy and
              Stripe Services Agreement, both available at{" "}
              <a href="https://stripe.com/gb/privacy" className="text-indigo-600 underline" target="_blank" rel="noopener noreferrer">stripe.com/gb/privacy</a>.
              Stripe is certified to PCI DSS Level 1, the highest level of certification.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">7. Data Security</h2>
            <p className="mt-3">
              We have implemented appropriate technical and organisational measures to protect your
              personal data against unauthorised or unlawful processing, accidental loss, destruction,
              or damage. These measures include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Encryption of data in transit using TLS 1.3 and data at rest using AES-256 encryption.</li>
              <li>Regular security assessments and vulnerability scanning.</li>
              <li>Access controls limiting personal data to authorised personnel on a need-to-know basis.</li>
              <li>Multi-factor authentication for administrative access.</li>
              <li>Procedures for dealing with data breaches, including notification to the ICO within 72 hours where required.</li>
            </ul>
            <p className="mt-3">
              While we take all reasonable steps to protect your personal data, no method of transmission
              over the Internet or electronic storage is completely secure. We cannot guarantee the
              absolute security of your data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">8. International Data Transfers</h2>
            <p className="mt-3">
              Your personal data may be transferred to and processed in countries outside the United Kingdom
              and the European Economic Area (EEA). Whenever we transfer your personal data out of the UK,
              we ensure a similar degree of protection is afforded to it by implementing at least one of
              the following safeguards:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Transferring to countries deemed to provide an adequate level of protection by the UK government (adequacy regulations).</li>
              <li>Using the International Data Transfer Agreement (IDTA) or the UK Addendum to the EU Standard Contractual Clauses (SCCs).</li>
              <li>Where these are not available, relying on derogations for specific situations as set out in the UK GDPR.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">9. Cookies</h2>
            <p className="mt-3">
              Our website uses cookies and similar technologies to distinguish you from other users.
              This helps us provide you with a good experience and allows us to improve our site.
              In accordance with PECR, we request your consent before placing non-essential cookies on your device.
            </p>
            <p className="mt-3">We use the following categories of cookies:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Strictly Necessary Cookies:</strong> Essential for the operation of our website. These do not require consent under PECR.</li>
              <li><strong>Analytical/Performance Cookies:</strong> Allow us to recognise and count visitors and understand how they navigate our site.</li>
              <li><strong>Functionality Cookies:</strong> Used to recognise you when you return and to personalise content.</li>
              <li><strong>Targeting Cookies:</strong> Record your visit, pages visited, and links followed to make advertising more relevant to you.</li>
            </ul>
            <p className="mt-3">
              You can manage your cookie preferences through your browser settings. Most browsers allow
              you to refuse or accept cookies, delete existing cookies, or set notification preferences.
              Please note that disabling cookies may affect the functionality of our website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">10. Data Retention</h2>
            <p className="mt-3">
              We will only retain your personal data for as long as necessary to fulfil the purposes
              we collected it for, including for the purposes of satisfying any legal, accounting, or
              reporting requirements. To determine the appropriate retention period, we consider the
              amount, nature, and sensitivity of the data, the potential risk of harm from unauthorised
              use or disclosure, the purposes for which we process it, and applicable legal requirements.
            </p>
            <p className="mt-3">
              By law, we must keep basic information about our customers (including contact, identity,
              financial, and transaction data) for six years after they cease being customers for tax
              purposes, in accordance with UK tax law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">11. Your Legal Rights</h2>
            <p className="mt-3">
              Under the UK GDPR, you have the following rights regarding your personal data:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Right of Access:</strong> Request access to your personal data (commonly known as a &quot;data subject access request&quot;).</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete personal data.</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your personal data in certain circumstances (&quot;right to be forgotten&quot;).</li>
              <li><strong>Right to Restrict Processing:</strong> Request restriction of processing in certain circumstances.</li>
              <li><strong>Right to Data Portability:</strong> Request transfer of your data to another party in a structured, commonly used, machine-readable format.</li>
              <li><strong>Right to Object:</strong> Object to processing of your personal data for direct marketing purposes, or where we rely on legitimate interests.</li>
              <li><strong>Rights in Automated Decision-Making:</strong> Not to be subject to decisions based solely on automated processing, including profiling, which produce legal effects.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:m18274357873@163.com" className="text-indigo-600 underline">m18274357873@163.com</a>.
              We will respond to your request within one month (which may be extended by two months for
              complex or numerous requests). There is no fee to exercise these rights unless your request
              is manifestly unfounded or excessive.
            </p>
            <p className="mt-3">
              You also have the right to lodge a complaint with the Information Commissioner&apos;s Office
              (ICO), the UK supervisory authority for data protection issues, at{" "}
              <a href="https://ico.org.uk" className="text-indigo-600 underline" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
              We would, however, appreciate the chance to deal with your concerns before you approach the ICO.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">12. Children&apos;s Privacy</h2>
            <p className="mt-3">
              Our services are not directed to individuals under the age of 18. We do not knowingly
              collect personal data from children. If we become aware that a child under 18 has provided
              us with personal data, we will take steps to delete such information promptly. If you are
              a parent or guardian and believe your child has provided us with personal data, please
              contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">13. Changes to This Policy</h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time to reflect changes in our practices or
              applicable laws. We will notify you of any material changes by posting the updated policy on
              this page and updating the &quot;Last updated&quot; date. We encourage you to review this policy
              periodically. If changes are material, we may provide additional notice, such as by email.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">14. Contact Us</h2>
            <p className="mt-3">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our
              data protection practices, please contact us:
            </p>
            <div className="mt-3 space-y-1">
              <p><strong>Beijixin</strong></p>
              <p>71-75 Shelton Street</p>
              <p>Covent Garden, London, WC2H 9JQ</p>
              <p>United Kingdom</p>
              <p className="mt-2">
                Email:{" "}
                <a href="mailto:m18274357873@163.com" className="text-indigo-600 underline">
                  m18274357873@163.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href="tel:+8618274357873" className="text-indigo-600 underline">
                  +86 18274357873
                </a>
              </p>
              <p>
                Contact Person: Jiahao Deng
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}