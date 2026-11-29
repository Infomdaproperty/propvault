"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"

const inputClass = "w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"
const labelClass = "block text-sm font-medium text-[#94a3b8] mb-1.5"

function NewExpenseForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const preselectedPropertyId = searchParams.get("propertyId") ?? ""

  const [propertyId, setPropertyId] = useState(preselectedPropertyId)
  const [category, setCategory] = useState("OTHER")
  const [amount, setAmount] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [description, setDescription] = useState("")
  const [file, setFile] = useState<File | null>(null)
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

    let photoUrl: string | undefined
    if (file) {
      const fd = new FormData()
      fd.append("file", file)
      const uploadRes = await fetch("/api/upload", { method: "POST", body: fd })
      if (!uploadRes.ok) {
        setError("Photo upload failed.")
        setLoading(false)
        return
      }
      const uploadData = await uploadRes.json()
      photoUrl = uploadData.url
    }

    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId,
        category,
        amount: parseFloat(amount),
        date,
        description: description || undefined,
        photoUrl,
      }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Failed to log expense.")
      return
    }
    router.push(preselectedPropertyId ? `/properties/${preselectedPropertyId}` : "/expenses")
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-white mb-6">Log expense</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-[#152235] rounded-[10px] border border-white/[0.08] p-6">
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
          <label className={labelClass}>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="INSURANCE">Insurance</option>
            <option value="MORTGAGE">Mortgage</option>
            <option value="LETTING_FEES">Letting fees</option>
            <option value="UTILITIES">Utilities</option>
            <option value="COUNCIL_TAX">Council tax</option>
            <option value="LEGAL">Legal</option>
            <option value="REFURBISHMENT">Refurbishment</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Amount (&pound;)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Date</label>
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Description (optional)</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Receipt photo (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm text-[#94a3b8] file:mr-4 file:py-2 file:px-4 file:rounded-[6px] file:border-0 file:text-sm file:font-medium file:bg-[#1e3045] file:text-[#e2e8f0] hover:file:bg-[#f97316] hover:file:text-white file:transition-colors file:cursor-pointer"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? "Saving..." : "Log expense"}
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

export default function NewExpensePage() {
  return (
    <Suspense>
      <NewExpenseForm />
    </Suspense>
  )
}
