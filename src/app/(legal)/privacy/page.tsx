export const metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
      <p className="text-[#94a3b8] mb-10">Last updated: 29 November 2026</p>

      <div className="space-y-10 text-[#94a3b8] leading-relaxed">

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Who we are</h2>
          <p>PropVault is operated by MDA Property Solutions Ltd (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). We are the data controller for personal data processed through this service. For any privacy queries, contact us at <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Data we collect</h2>
          <p className="mb-3">We collect the following categories of data when you use PropVault:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><span className="text-[#e2e8f0] font-medium">Account data:</span> your name, email address and password (stored as a one-way hash).</li>
            <li><span className="text-[#e2e8f0] font-medium">Property data:</span> addresses, property types, room counts and compliance certificate dates you enter.</li>
            <li><span className="text-[#e2e8f0] font-medium">Tenant data:</span> names, email addresses and phone numbers of tenants you record.</li>
            <li><span className="text-[#e2e8f0] font-medium">Financial data:</span> expense records and amounts you log. We do not store payment card details; these are handled by Stripe.</li>
            <li><span className="text-[#e2e8f0] font-medium">Usage data:</span> standard server logs including IP address and browser type, retained for up to 90 days.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. How we use your data</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide and maintain the PropVault service.</li>
            <li>To send transactional emails: account confirmation, password resets, compliance reminders and billing notifications.</li>
            <li>To process subscription payments via Stripe.</li>
            <li>To comply with our legal obligations.</li>
          </ul>
          <p className="mt-3">Our lawful basis is contract performance for data necessary to deliver the service, and legitimate interests for security logging and service improvement.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Third-party processors</h2>
          <p className="mb-3">We share data with the following sub-processors only to the extent necessary to operate the service:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><span className="text-[#e2e8f0] font-medium">Neon (Neon Inc.):</span> cloud PostgreSQL database hosting your account and property data, hosted in the EU.</li>
            <li><span className="text-[#e2e8f0] font-medium">Stripe:</span> payment processing. Stripe stores your billing details under their own privacy policy.</li>
            <li><span className="text-[#e2e8f0] font-medium">Resend:</span> transactional email delivery.</li>
            <li><span className="text-[#e2e8f0] font-medium">Cloudinary:</span> receipt photo storage.</li>
            <li><span className="text-[#e2e8f0] font-medium">Vercel:</span> application hosting.</li>
          </ul>
          <p className="mt-3">We do not sell your data to any third party and we do not use it for advertising.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Tenant personal data</h2>
          <p>When you enter tenant details into PropVault, you are the data controller for that personal data and we act as your data processor. You are responsible for ensuring you have a lawful basis to record and store tenant information, and for responding to any requests from tenants about their data. We will assist you on request.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. Data retention</h2>
          <p>We retain your account and property data for as long as your account is active. If you close your account, we delete your data within 30 days, except where we are required to retain it for legal or regulatory purposes (such as records of transactions).</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Your rights</h2>
          <p className="mb-3">Under UK GDPR you have the right to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access the personal data we hold about you.</li>
            <li>Correct inaccurate data.</li>
            <li>Request deletion of your data.</li>
            <li>Object to or restrict processing in certain circumstances.</li>
            <li>Receive your data in a portable format.</li>
          </ul>
          <p className="mt-3">To exercise any of these rights, email <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a>. We will respond within 30 days. You also have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#f97316] hover:underline">ico.org.uk</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Security</h2>
          <p>Passwords are stored as bcrypt hashes. All data in transit is encrypted using TLS. We apply access controls to limit who can access production data. No system is perfectly secure; in the event of a breach affecting your data, we will notify you as required by UK GDPR.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. Cookies</h2>
          <p>PropVault uses a single session cookie to keep you signed in. We do not use advertising cookies or third-party tracking cookies. No cookie consent banner is required for a session-only cookie used solely to operate the service.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Changes to this policy</h2>
          <p>We may update this policy from time to time. We will notify you by email of material changes at least 14 days before they take effect.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">11. Contact</h2>
          <p>MDA Property Solutions Ltd<br />Email: <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a></p>
        </section>

      </div>
    </div>
  )
}