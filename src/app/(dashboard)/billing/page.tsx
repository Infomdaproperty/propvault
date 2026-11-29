"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function BillingContent() {
  const searchParams = useSearchParams()
  const justSubscribed = searchParams.get("subscribed") === "1" || typeof window !== "undefined" && window.location.search.includes("subscribed=1")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{ subscriptionStatus: string | null; trialEndsAt: string | null } | null>(null)

  useEffect(() => {
    fetch("/api/billing/status").then(r => r.json()).then(setStatus)
  }, [])

  const trialDaysLeft = status?.trialEndsAt
    ? Math.max(0, Math.ceil((new Date(status.trialEndsAt).getTime() - Date.now()) / 86400000))
    : null

  const isActive = status?.subscriptionStatus === "active"
  const isTrialing = trialDaysLeft !== null && trialDaysLeft > 0

  async function subscribe() {
    setLoading(true)
    const res = await fetch("/api/stripe/checkout", { method: "POST" })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else setLoading(false)
  }

  async function manage() {
    setLoading(true)
    const res = await fetch("/api/stripe/portal", { method: "POST" })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else setLoading(false)
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-white mb-6">Billing</h1>

      {justSubscribed && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-400 rounded-[10px] px-5 py-4 mb-6 text-sm">
          Subscription activated. Welcome to PropVault Pro.
        </div>
      )}

      <div className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-semibold text-white text-lg">PropVault</h2>
            <p className="text-sm text-[#94a3b8]">Property management for UK landlords</p>
          </div>
          <span className="text-2xl font-bold text-white">
            &pound;9.99<span className="text-sm font-normal text-[#94a3b8]">/mo</span>
          </span>
        </div>

        {!status ? (
          <p className="text-sm text-[#94a3b8]">Loading...</p>
        ) : isActive ? (
          <div>
            <span className="inline-block bg-green-500/15 text-green-400 border border-green-500/20 text-xs font-semibold px-2.5 py-1 rounded-full mb-4">
              Active
            </span>
            <p className="text-sm text-[#94a3b8] mb-4">Your subscription is active. Manage it below.</p>
            <button
              onClick={manage}
              disabled={loading}
              className="bg-[#1e3045] hover:bg-[#243d58] text-[#e2e8f0] rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "Manage subscription"}
            </button>
          </div>
        ) : isTrialing ? (
          <div>
            <span className="inline-block bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/20 text-xs font-semibold px-2.5 py-1 rounded-full mb-4">
              Free trial: {trialDaysLeft} day{trialDaysLeft !== 1 ? "s" : ""} left
            </span>
            <p className="text-sm text-[#94a3b8] mb-4">
              Your free trial ends in {trialDaysLeft} day{trialDaysLeft !== 1 ? "s" : ""}. Subscribe to keep full access.
            </p>
            <button
              onClick={subscribe}
              disabled={loading}
              className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "Subscribe for \u00a39.99/month"}
            </button>
          </div>
        ) : (
          <div>
            <span className="inline-block bg-red-500/15 text-red-400 border border-red-500/20 text-xs font-semibold px-2.5 py-1 rounded-full mb-4">
              Trial ended
            </span>
            <p className="text-sm text-[#94a3b8] mb-4">
              Your free trial has ended. Subscribe to continue using PropVault.
            </p>
            <button
              onClick={subscribe}
              disabled={loading}
              className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "Subscribe for \u00a39.99/month"}
            </button>
          </div>
        )}
      </div>

      <div className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-6">
        <h3 className="font-semibold text-white mb-4">What is included</h3>
        <ul className="space-y-2">
          {[
            "Unlimited properties",
            "Compliance certificate tracking (EPC, Gas Safety, EICR and more)",
            "Tenant management",
            "Expense tracking with photo receipts",
            "Compliance alerts by email",
          ].map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-[#94a3b8]">
              <span className="text-[#f97316]">+</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function BillingPage() {
  return (
    <Suspense>
      <BillingContent />
    </Suspense>
  )
}