"use client"

import { useRouter } from "next/navigation"

type ItemType = "tenancy" | "expense" | "trade"

const paths: Record<ItemType, (id: string) => string> = {
  tenancy: (id) => `/api/tenants/${id}`,
  expense: (id) => `/api/expenses/${id}`,
  trade:   (id) => `/api/trades/${id}`,
}

export function DeleteButton({ id, type }: { id: string; type: ItemType }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm(`Delete this ${type}? This cannot be undone.`)) return
    const res = await fetch(paths[type](id), { method: "DELETE" })
    if (res.ok) router.refresh()
    else alert("Could not delete. Try again.")
  }

  return (
    <button
      onClick={handleDelete}
      className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded hover:bg-red-400/10 flex-shrink-0"
      aria-label={`Delete ${type}`}
    >
      Delete
    </button>
  )
}