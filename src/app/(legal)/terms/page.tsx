export const metadata = { title: "Terms of Service" }

export default function TermsPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-white mb-2">Terms of Service</h1>
      <p className="text-[#94a3b8] mb-10">Last updated: 29 November 2026</p>

      <div className="space-y-10 text-[#94a3b8] leading-relaxed">

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Who we are</h2>
          <p>PropVault is operated by MDA Property Solutions Ltd, a company registered in England and Wales. By creating an account you agree to these terms. If you do not agree, do not use the service.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. The service</h2>
          <p>PropVault is a property management platform for UK landlords. It lets you record properties, tenants, compliance certificates and expenses. It is a record-keeping tool. It does not provide legal, tax, financial or compliance advice, and nothing in the service constitutes such advice. You remain solely responsible for meeting your legal obligations as a landlord.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Your account</h2>
          <p>You must be at least 18 years old to use PropVault. You are responsible for keeping your password secure and for all activity on your account. Tell us immediately at <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a> if you believe your account has been compromised.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Free trial and subscription</h2>
          <p>New accounts receive a 14-day free trial. No payment is taken during the trial. After the trial, continued access requires a paid subscription at the price shown at sign-up. Payment is processed securely by Stripe. Subscriptions renew monthly until cancelled. You may cancel at any time through the billing page inside the app; cancellation takes effect at the end of the current billing period.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Refunds</h2>
          <p>We do not offer refunds for partial months. If you believe you have been charged in error, contact us within 14 days at <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a> and we will review it promptly.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. Your data</h2>
          <p>You own the data you enter into PropVault. We do not sell it or share it with third parties except as necessary to operate the service (see our Privacy Policy). You may export or delete your data at any time by contacting us.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Acceptable use</h2>
          <p>You agree not to use PropVault to store data you are not authorised to hold, to attempt to access other users&apos; data, to reverse-engineer the service, or to use it in any way that breaches UK law. We may suspend or terminate accounts that breach these terms without notice.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Availability</h2>
          <p>We aim to keep PropVault available at all times but cannot guarantee uninterrupted access. We will give reasonable notice of planned maintenance. We are not liable for losses caused by downtime.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. Limitation of liability</h2>
          <p>To the fullest extent permitted by law, MDA Property Solutions Ltd is not liable for any indirect, incidental or consequential loss arising from your use of PropVault. Our total liability to you in any 12-month period is limited to the subscription fees you paid in that period.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Changes to these terms</h2>
          <p>We may update these terms from time to time. We will notify you by email at least 14 days before material changes take effect. Continued use after that date means you accept the new terms.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">11. Governing law</h2>
          <p>These terms are governed by the law of England and Wales. Any disputes will be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">12. Contact</h2>
          <p>MDA Property Solutions Ltd<br />Email: <a href="mailto:info@mdaproperty.co.uk" className="text-[#f97316] hover:underline">info@mdaproperty.co.uk</a></p>
        </section>

      </div>
    </div>
  )
}