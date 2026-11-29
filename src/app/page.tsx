import Link from "next/link"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function Home() {
  const session = await auth()
  if (session) redirect("/dashboard")

  return (
    <div className="min-h-screen bg-[#0d1a2d] text-[#e2e8f0]">
      {/* Nav */}
      <nav className="border-b border-white/[0.06] px-6 py-4 sticky top-0 bg-[#0d1a2d]/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold">
            <span className="text-white">Prop</span>
            <span className="text-[#f97316]">Vault</span>
          </span>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-[#94a3b8] hover:text-white transition-colors hidden md:block">Features</a>
            <a href="#pricing" className="text-sm text-[#94a3b8] hover:text-white transition-colors hidden md:block">Pricing</a>
            <Link href="/sign-in" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wide">
          Built for UK landlords
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Property management<br />
          <span className="text-[#f97316]">that actually works</span>
        </h1>
        <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto mb-10">
          Track your properties, tenants, compliance certificates and expenses in one place.
          Stay on top of Gas Safety, EICR, EPC and more, without the spreadsheets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
          <Link
            href="/sign-up"
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] px-8 py-3.5 text-base font-semibold transition-colors"
          >
            Start 14-day free trial
          </Link>
          <Link
            href="/sign-in"
            className="border border-white/10 hover:border-white/20 text-[#e2e8f0] rounded-[10px] px-8 py-3.5 text-base transition-colors"
          >
            Sign in
          </Link>
        </div>
        <p className="text-xs text-[#94a3b8]">14-day free trial. No credit card required.</p>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-12">Everything in one place</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: "ðŸ ",
              title: "Property portfolio",
              body: "Add unlimited properties. Each gets its own compliance dashboard, tenant list and expense tracker.",
            },
            {
              icon: "ðŸ‘¤",
              title: "Tenant management",
              body: "Record tenancy details, start and end dates, and link tenants to their property in seconds.",
            },
            {
              icon: "âœ…",
              title: "Compliance tracking",
              body: "RAG-status alerts for Gas Safety, EICR, EPC, PAT, Fire Alarm and Legionella. Email reminders at 60, 30 and 7 days.",
            },
            {
              icon: "Â£",
              title: "Expense tracking",
              body: "Log maintenance, insurance, mortgage and letting fees. Attach receipt photos for your records.",
            },
            {
              icon: "ðŸ”§",
              title: "Trades management",
              body: "Keep a list of your trusted contractors and tradespeople, with contact details and trade.",
            },
            {
              icon: "ðŸ“§",
              title: "Email alerts",
              body: "Automatic reminders before compliance certificates expire, so nothing slips through.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-6"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-white/[0.06] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white text-center mb-12">Up and running in minutes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Create your account", body: "Sign up free. No credit card required to start your 14-day trial." },
              { step: "2", title: "Add your properties", body: "Enter your addresses. Compliance certificates are set up automatically for each one." },
              { step: "3", title: "Stay compliant", body: "Update certificate expiry dates, log tenants and track every expense with a photo receipt." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-white/[0.06] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white text-center mb-4">Simple pricing</h2>
          <p className="text-[#94a3b8] text-center mb-12">One plan. Everything included. Cancel any time.</p>
          <div className="max-w-sm mx-auto">
            <div className="bg-[#152235] rounded-[16px] border border-[#f97316]/30 p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  14-day free trial
                </span>
              </div>
              <div className="text-center mb-8">
                <p className="text-[#94a3b8] text-sm mb-2">PropVault</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold text-white">&pound;9.99</span>
                  <span className="text-[#94a3b8] mb-2">/month</span>
                </div>
                <p className="text-xs text-[#94a3b8] mt-2">No credit card required to start</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited properties",
                  "Compliance certificate tracking",
                  "Email reminders at 60, 30 and 7 days",
                  "Tenant and tenancy management",
                  "Expense tracking with photo receipts",
                  "Trades and contractor records",
                  "Cancel any time",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-[#e2e8f0]">
                    <span className="text-[#f97316] text-base leading-none">+</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/sign-up"
                className="block w-full text-center bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] py-3.5 text-sm font-semibold transition-colors"
              >
                Start free trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get organised?</h2>
          <p className="text-[#94a3b8] mb-8">
            Join landlords across the UK who use PropVault to stay on top of compliance and simplify their portfolio.
          </p>
          <Link
            href="/sign-up"
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] px-8 py-3.5 text-base font-semibold transition-colors inline-block"
          >
            Create your free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#94a3b8]">
          <span>
            <span className="text-white font-semibold">Prop</span>
            <span className="text-[#f97316] font-semibold">Vault</span>
            <span className="ml-2">&copy; {new Date().getFullYear()} MDA Property Solutions Ltd</span>
          </span>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <Link href="/sign-in" className="hover:text-white transition-colors">Sign in</Link>
            <Link href="/sign-up" className="hover:text-white transition-colors">Sign up</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}