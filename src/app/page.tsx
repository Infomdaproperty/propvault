import Link from "next/link"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

function IconHome() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/>
    </svg>
  )
}
function IconUser() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  )
}
function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <path d="M12 2l8 3v6c0 5-3.5 9.3-8 11-4.5-1.7-8-6-8-11V5l8-3z"/><path d="M9 12l2 2 4-4"/>
    </svg>
  )
}
function IconReceipt() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>
    </svg>
  )
}
function IconWrench() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}
function IconBell() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#f97316]">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
    </svg>
  )
}

const features = [
  { icon: <IconHome />, title: "Property portfolio", body: "Add unlimited properties. Each gets its own compliance dashboard, tenant list and expense tracker." },
  { icon: <IconUser />, title: "Tenant management", body: "Record tenancy details, start and end dates, and link tenants to their property in seconds." },
  { icon: <IconShield />, title: "Compliance tracking", body: "RAG-status alerts for Gas Safety, EICR, EPC, PAT, Fire Alarm and Legionella. Email reminders at 60, 30 and 7 days." },
  { icon: <IconReceipt />, title: "Expense tracking", body: "Log maintenance, insurance, mortgage and letting fees. Attach receipt photos for your records." },
  { icon: <IconWrench />, title: "Trades management", body: "Keep a list of your trusted contractors and tradespeople, with contact details and trade." },
  { icon: <IconBell />, title: "Email alerts", body: "Automatic reminders before compliance certificates expire, so nothing slips through." },
]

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
            <Link href="/sign-in" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Sign in</Link>
            <Link href="/sign-up" className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors">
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
          <Link href="/sign-up" className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] px-8 py-3.5 text-base font-semibold transition-colors">
            Start 14-day free trial
          </Link>
          <Link href="/sign-in" className="border border-white/10 hover:border-white/20 text-[#e2e8f0] rounded-[10px] px-8 py-3.5 text-base transition-colors">
            Sign in
          </Link>
        </div>
        <p className="text-xs text-[#94a3b8]">14-day free trial. No credit card required.</p>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-12">Everything in one place</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-6">
              <div className="mb-4">{f.icon}</div>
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
                <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">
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
                    <span className="text-[#f97316] text-base leading-none flex-shrink-0">+</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/sign-up" className="block w-full text-center bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] py-3.5 text-sm font-semibold transition-colors">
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
          <Link href="/sign-up" className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[10px] px-8 py-3.5 text-base font-semibold transition-colors inline-block">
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
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/sign-in" className="hover:text-white transition-colors">Sign in</Link>
            <Link href="/sign-up" className="hover:text-white transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}