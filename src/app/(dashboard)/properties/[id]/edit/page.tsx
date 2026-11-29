"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useParams } from "next/navigation"

function EditPropertyForm() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [address, setAddress] = useState("")
  const [type, setType] = useState("OTHER")
  const [rooms, setRooms] = useState(1)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    fetch(`/api/properties/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setAddress(data.address ?? "")
        setType(data.type ?? "OTHER")
        setRooms(data.rooms ?? 1)
        setFetching(false)
      })
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const res = await fetch(`/api/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address, type, rooms }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Update failed.")
      return
    }
    router.push(`/properties/${id}`)
  }

  async function handleArchive() {
    if (!confirm("Archive this property? It will be hidden from your list.")) return
    await fetch(`/api/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ archived: true }),
    })
    router.push("/properties")
  }

  if (fetching) return <p className="text-slate-500 text-sm">Loading...</p>

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Edit property</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl border p-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Property type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="DETACHED">Detached</option>
            <option value="SEMI_DETACHED">Semi-detached</option>
            <option value="TERRACED">Terraced</option>
            <option value="FLAT">Flat</option>
            <option value="HMO">HMO</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Number of rooms</label>
          <input
            type="number"
            min={1}
            required
            value={rooms}
            onChange={(e) => setRooms(parseInt(e.target.value))}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-slate-800 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-slate-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save changes"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="border rounded-lg px-5 py-2 text-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleArchive}
            className="ml-auto border border-red-200 text-red-600 rounded-lg px-5 py-2 text-sm hover:bg-red-50"
          >
            Archive
          </button>
        </div>
      </form>
    </div>
  )
}

export default function EditPropertyPage() {
  return (
    <Suspense>
      <EditPropertyForm />
    </Suspense>
  )
}
