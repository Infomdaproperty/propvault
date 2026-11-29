"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/properties", label: "Properties" },
  { href: "/tenants", label: "Tenants" },
  { href: "/compliance", label: "Compliance" },
  { href: "/trades", label: "Trades" },
  { href: "/expenses", label: "Expenses" },
]

export default function Nav() {
  const pathname = usePathname()
  return (
    <nav className="bg-[#0d1a2d]/95 backdrop-blur border-b border-white/[0.08] px-6 py-4 flex items-center gap-6 sticky top-0 z-50">
      <Link href="/dashboard" className="font-bold text-lg mr-4 flex-shrink-0">
        <span className="text-white">Prop</span><span className="text-[#f97316]">Vault</span>
      </Link>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`text-sm transition-colors ${
            pathname === l.href || (l.href !== "/dashboard" && pathname.startsWith(l.href))
              ? "text-[#f97316] font-semibold"
              : "text-[#94a3b8] hover:text-[#e2e8f0]"
          }`}
        >
          {l.label}
        </Link>
      ))}
      <div className="ml-auto flex items-center gap-4">
        <Link
          href="/billing"
          className={`text-sm transition-colors ${pathname === "/billing" ? "text-[#f97316] font-semibold" : "text-[#94a3b8] hover:text-[#e2e8f0]"}`}
        >
          Billing
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/sign-in" })}
          className="text-sm text-[#94a3b8] hover:text-[#e2e8f0] transition-colors"
        >
          Sign out
        </button>
      </div>
    </nav>
  )
}