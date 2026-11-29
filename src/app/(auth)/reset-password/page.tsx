"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"

function ResetForm() {
  const params = useSearchParams()
  const router = useRouter()
  const token = params.get("token") ?? ""
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) { setError("Passwords do not match."); return }
    setLoading(true)
    setError("")
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    })
    setLoading(false)
    if (res.ok) {
      router.push("/sign-in?reset=1")
    } else {
      const data = await res.json()
      setError(data.error ?? "Something went wrong.")
    }
  }

  if (!token) return <p className="text-sm text-red-400 text-center">Invalid reset link.</p>

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-lg font-semibold text-white mb-6">Choose a new password</h1>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div>
        <label className="block text-sm text-[#94a3b8] mb-1.5">New password</label>
        <input
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-3 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors"
        />
      </div>
      <div>
        <label className="block text-sm text-[#94a3b8] mb-1.5">Confirm password</label>
        <input
          type="password"
          required
          minLength={8}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-3 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] py-3 text-sm font-semibold transition-colors disabled:opacity-50"
      >
        {loading ? "Saving..." : "Set new password"}
      </button>
    </form>
  )
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-[#0d1a2d] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-2xl font-bold"><span className="text-white">Prop</span><span className="text-[#f97316]">Vault</span></span>
          <p className="text-sm text-[#94a3b8] mt-1">Property management for UK landlords</p>
        </div>
        <div className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-8">
          <Suspense fallback={<p className="text-sm text-[#94a3b8]">Loading...</p>}>
            <ResetForm />
          </Suspense>
          <p className="text-center text-sm text-[#94a3b8] mt-6">
            <Link href="/sign-in" className="text-[#f97316] hover:underline">Back to sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}