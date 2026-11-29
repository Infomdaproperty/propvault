"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignUpPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Registration failed.")
      return
    }
    router.push("/sign-in")
  }

  const inputClass = "w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d1a2d] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-3xl font-bold text-white">Prop</span>
          <span className="text-3xl font-bold text-[#f97316]">Vault</span>
          <p className="text-[#94a3b8] text-sm mt-2">Property management for UK landlords</p>
        </div>
        <div className="bg-[#152235] rounded-[10px] border border-white/[0.08] p-8">
          <h1 className="text-xl font-semibold text-white mb-6">Create your account</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Password</label>
              <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
          <p className="text-xs text-[#94a3b8] text-center mt-4">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="text-[#f97316] hover:underline">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy" className="text-[#f97316] hover:underline">Privacy Policy</Link>.
          </p>
          <p className="mt-5 text-sm text-[#94a3b8] text-center">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-[#f97316] hover:text-[#ea6a08] font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
