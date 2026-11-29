"use client"

import { useState, Suspense } from "react"
import { useRouter } from "next/navigation"

const inputClass = "w-full bg-[#0d1a2d] border border-white/10 rounded-[8px] px-3 py-2.5 text-sm text-[#e2e8f0] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-colors"
const labelClass = "block text-sm font-medium text-[#94a3b8] mb-1.5"

function NewPropertyForm() {
  const router = useRouter()
  const [address, setAddress] = useState("")
  const [type, setType] = useState("OTHER")
  const [rooms, setRooms] = useState(1)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await fetch("/api/properties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address, type, rooms }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Failed to add property.")
      return
    }
    const property = await res.json()
    router.push(`/properties/${property.id}`)
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-white mb-6">Add property</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-[#152235] rounded-[10px] border border-white/[0.08] p-6">
        <div>
          <label className={labelClass}>Address</label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. 12 High Street, Aberdeen, AB10 1AA"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Property type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
            <option value="DETACHED">Detached</option>
            <option value="SEMI_DETACHED">Semi-detached</option>
            <option value="TERRACED">Terraced</option>
            <option value="FLAT">Flat</option>
            <option value="HMO">HMO</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Number of rooms</label>
          <input
            type="number"
            min={1}
            required
            value={rooms}
            onChange={(e) => setRooms(parseInt(e.target.value))}
            className={inputClass}
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add property"}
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

export default function NewPropertyPage() {
  return (
    <Suspense>
      <NewPropertyForm />
    </Suspense>
  )
}
