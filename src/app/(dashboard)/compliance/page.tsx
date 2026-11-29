"use client"

import { useState, useEffect } from "react"

type ComplianceItem = {
  id: string
  type: string
  status: "RED" | "AMBER" | "GREEN"
  expiryDate: string | null
  notes: string | null
  property: { id: string; address: string }
}

function ragColour(status: string) {
  if (status === "GREEN") return "bg-green-500/15 text-green-400 border border-green-500/20"
  if (status === "AMBER") return "bg-amber-500/15 text-amber-400 border border-amber-500/20"
  return "bg-red-500/15 text-red-400 border border-red-500/20"
}

const inputClass = "w-full bg-[#0d1a2d] border border-white/10 rounded-[6px] px-2 py-1.5 text-xs text-[#e2e8f0] focus:outline-none focus:border-[#f97316]/50 transition-colors"

export default function CompliancePage() {
  const [items, setItems] = useState<ComplianceItem[]>([])
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState({ status: "", expiryDate: "", notes: "" })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch("/api/compliance")
      .then((r) => r.json())
      .then(setItems)
  }, [])

  function startEdit(item: ComplianceItem) {
    setEditing(item.id)
    setForm({
      status: item.status,
      expiryDate: item.expiryDate ? item.expiryDate.split("T")[0] : "",
      notes: item.notes ?? "",
    })
  }

  async function save(id: string) {
    setSaving(true)
    const res = await fetch("/api/compliance", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        status: form.status,
        expiryDate: form.expiryDate || null,
        notes: form.notes || null,
      }),
    })
    setSaving(false)
    if (res.ok) {
      const updated = await res.json()
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...updated } : i)))
      setEditing(null)
    }
  }

  const grouped = items.reduce<Record<string, ComplianceItem[]>>((acc, item) => {
    const key = item.property.id
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Compliance</h1>
      {Object.entries(grouped).map(([, groupItems]) => (
        <div key={groupItems[0].property.id} className="mb-8">
          <h2 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wide mb-3">
            {groupItems[0].property.address}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {groupItems.map((item) => (
              <div key={item.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#e2e8f0]">{item.type.replace(/_/g, " ")}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${ragColour(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                {editing === item.id ? (
                  <div className="space-y-2 mt-3">
                    <select
                      value={form.status}
                      onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="RED">RED</option>
                      <option value="AMBER">AMBER</option>
                      <option value="GREEN">GREEN</option>
                    </select>
                    <input
                      type="date"
                      value={form.expiryDate}
                      onChange={(e) => setForm((f) => ({ ...f, expiryDate: e.target.value }))}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Notes"
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      className={inputClass}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => save(item.id)}
                        disabled={saving}
                        className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[6px] px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50"
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => setEditing(null)}
                        className="border border-white/10 text-[#94a3b8] hover:text-[#e2e8f0] rounded-[6px] px-3 py-1.5 text-xs transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-1">
                    {item.expiryDate ? (
                      <p className="text-xs text-[#94a3b8]">
                        Expires {new Date(item.expiryDate).toLocaleDateString("en-GB")}
                      </p>
                    ) : (
                      <p className="text-xs text-[#94a3b8]/50">No expiry date</p>
                    )}
                    {item.notes && <p className="text-xs text-[#94a3b8] mt-0.5">{item.notes}</p>}
                    <button
                      onClick={() => startEdit(item)}
                      className="text-xs text-[#f97316] hover:text-[#ea6a08] mt-2 transition-colors"
                    >
                      Update
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
