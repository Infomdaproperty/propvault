"use client"

import { useRouter } from "next/navigation"

export function PropertyActions({ id, archived }: { id: string; archived: boolean }) {
  const router = useRouter()

  async function handleArchive() {
    const action = archived ? "unarchive" : "archive"
    if (!confirm(`${action.charAt(0).toUpperCase() + action.slice(1)} this property?`)) return
    const res = await fetch(`/api/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ archived: !archived }),
    })
    if (res.ok) router.refresh()
    else alert("Could not update property.")
  }

  async function handleDelete() {
    if (!confirm("Permanently delete this property and all its data? This cannot be undone.")) return
    const res = await fetch(`/api/properties/${id}`, { method: "DELETE" })
    if (res.ok) router.push("/properties")
    else alert("Could not delete property.")
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handleArchive}
        className="border border-white/10 text-[#94a3b8] hover:text-[#e2e8f0] hover:border-white/20 rounded-[8px] px-4 py-2 text-sm transition-colors"
      >
        {archived ? "Unarchive" : "Archive"}
      </button>
      <button
        onClick={handleDelete}
        className="border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-[8px] px-4 py-2 text-sm transition-colors"
      >
        Delete
      </button>
    </div>
  )
}