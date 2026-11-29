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
    <nav className="bg-[#0d1a2d]/95 backdrop-blur border-b border-white/[0.08] sticky top-0 z-50">
      <div className="px-6 py-4 flex items-center gap-1 overflow-x-auto scrollbar-none">
        <Link href="/dashboard" className="font-bold text-lg mr-3 flex-shrink-0">
          <span className="text-white">Prop</span><span className="text-[#f97316]">Vault</span>
        </Link>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`text-sm transition-colors px-3 py-1.5 rounded-[6px] flex-shrink-0 ${
              pathname === l.href || (l.href !== "/dashboard" && pathname.startsWith(l.href))
                ? "text-[#f97316] font-semibold bg-[#f97316]/10"
                : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04]"
            }`}
          >
            {l.label}
          </Link>
        ))}
        <div className="ml-auto flex items-center gap-2 flex-shrink-0 pl-2">
          <Link
            href="/billing"
            className={`text-sm transition-colors px-3 py-1.5 rounded-[6px] ${pathname === "/billing" ? "text-[#f97316] font-semibold bg-[#f97316]/10" : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-white/[0.04]"}`}
          >
            Billing
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/sign-in" })}
            className="text-sm text-[#94a3b8] hover:text-[#e2e8f0] transition-colors px-3 py-1.5 rounded-[6px] hover:bg-white/[0.04]"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  )
}