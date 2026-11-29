"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"

const inputClass = "w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"
const labelClass = "block text-sm font-medium text-[#94a3b8] mb-1.5"

function NewTenantForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const preselectedPropertyId = searchParams.get("propertyId") ?? ""

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [propertyId, setPropertyId] = useState(preselectedPropertyId)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [properties, setProperties] = useState<{ id: string; address: string }[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch("/api/properties")
      .then((r) => r.json())
      .then((data) => setProperties(data))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await fetch("/api/tenants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone: phone || undefined, propertyId, startDate, endDate: endDate || undefined }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Failed to add tenant.")
      return
    }
    router.push(preselectedPropertyId ? `/properties/${preselectedPropertyId}` : "/tenants")
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-white mb-6">Add tenant</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-[#152235] rounded-[10px] border border-white/[0.08] p-6">
        <div>
          <label className={labelClass}>Full name</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Phone (optional)</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Property</label>
          <select required value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className={inputClass}>
            <option value="">Select property</option>
            {properties.map((p) => (
              <option key={p.id} value={p.id}>{p.address}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Tenancy start date</label>
          <input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Tenancy end date (optional)</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add tenant"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="border border-white/10 text-[#94a3b8] hover:text-[#e2e8f0] hover:border-white/20 rounded-[8px] px-5 py-2.5 text-sm transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default function NewTenantPage() {
  return (
    <Suspense>
      <NewTenantForm />
    </Suspense>
  )
}
