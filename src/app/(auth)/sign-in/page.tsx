"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await signIn("credentials", { email, password, redirect: false })
    setLoading(false)
    if (res?.error) {
      setError("Invalid email or password.")
      return
    }
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d1a2d] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-3xl font-bold text-white">Prop</span>
          <span className="text-3xl font-bold text-[#f97316]">Vault</span>
          <p className="text-[#94a3b8] text-sm mt-2">Property management for UK landlords</p>
        </div>
        <div className="bg-[#152235] rounded-[10px] border border-white/[0.08] p-8">
          <h1 className="text-xl font-semibold text-white mb-6">Sign in</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"
              />
            </div>
            <div className="flex justify-end -mt-2">
              <Link href="/forgot-password" className="text-xs text-[#94a3b8] hover:text-[#f97316] transition-colors">
                Forgot password?
              </Link>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-5 text-sm text-[#94a3b8] text-center">
            No account?{" "}
            <Link href="/sign-up" className="text-[#f97316] hover:text-[#ea6a08] font-medium transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
