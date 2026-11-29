"use client"

import { useState } from "react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#0d1a2d] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-2xl font-bold"><span className="text-white">Prop</span><span className="text-[#f97316]">Vault</span></span>
          <p className="text-sm text-[#94a3b8] mt-1">Property management for UK landlords</p>
        </div>
        <div className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-8">
          {submitted ? (
            <div className="text-center">
              <p className="text-[#e2e8f0] mb-2 font-semibold">Check your email</p>
              <p className="text-sm text-[#94a3b8] mb-6">If that address is registered, a reset link is on its way. It expires in 1 hour.</p>
              <Link href="/sign-in" className="text-sm text-[#f97316] hover:underline">Back to sign in</Link>
            </div>
          ) : (
            <>
              <h1 className="text-lg font-semibold text-white mb-6">Reset your password</h1>
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-3 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send reset link"}
                </button>
              </form>
              <p className="text-center text-sm text-[#94a3b8] mt-6">
                <Link href="/sign-in" className="text-[#f97316] hover:underline">Back to sign in</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}