"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function NewTradespersonPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", trade: "", phone: "", email: "", notes: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await fetch("/api/trades", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setLoading(false)
    if (res.ok) router.push("/trades")
    else {
      const data = await res.json()
      setError(data.error ?? "Something went wrong.")
    }
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-white mb-6">Add tradesperson</h1>
      <form onSubmit={submit} className="bg-[#152235] rounded-[12px] border border-white/[0.08] p-6 space-y-4">
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div>
          <label className="block text-sm text-[#94a3b8] mb-1.5">Name *</label>
          <input required value={form.name} onChange={(e) => update("name", e.target.value)}
            className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-2.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors" />
        </div>
        <div>
          <label className="block text-sm text-[#94a3b8] mb-1.5">Trade *</label>
          <input required placeholder="e.g. Electrician, Plumber, Gas engineer" value={form.trade} onChange={(e) => update("trade", e.target.value)}
            className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-[#f97316]/50 transition-colors" />
        </div>
        <div>
          <label className="block text-sm text-[#94a3b8] mb-1.5">Phone</label>
          <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
            className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-2.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors" />
        </div>
        <div>
          <label className="block text-sm text-[#94a3b8] mb-1.5">Email</label>
          <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
            className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-2.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors" />
        </div>
        <div>
          <label className="block text-sm text-[#94a3b8] mb-1.5">Notes</label>
          <textarea rows={3} value={form.notes} onChange={(e) => update("notes", e.target.value)}
            className="w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-4 py-2.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors resize-none" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50">
            {loading ? "Saving..." : "Save"}
          </button>
          <button type="button" onClick={() => router.back()}
            className="border border-white/10 text-[#94a3b8] hover:text-[#e2e8f0] rounded-[8px] px-5 py-2.5 text-sm transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}