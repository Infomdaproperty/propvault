"use client"

import { useRouter } from "next/navigation"

export function DeleteButton({ id, type }: { id: string; type: "tenancy" | "expense" }) {
  const router = useRouter()
  const path = type === "tenancy" ? `/api/tenants/${id}` : `/api/expenses/${id}`
  const label = type === "tenancy" ? "tenancy" : "expense"

  async function handleDelete() {
    if (!confirm(`Delete this ${label}? This cannot be undone.`)) return
    const res = await fetch(path, { method: "DELETE" })
    if (res.ok) router.refresh()
    else alert("Could not delete. Try again.")
  }

  return (
    <button
      onClick={handleDelete}
      className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded hover:bg-red-400/10"
      aria-label={`Delete ${label}`}
    >
      Delete
    </button>
  )
}