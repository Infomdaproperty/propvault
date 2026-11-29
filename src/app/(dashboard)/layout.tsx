import Nav from "@/components/nav"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/sign-in")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, subscriptionStatus: true, trialEndsAt: true },
  })

  const isAdmin = user?.role === "ADMIN"
  const isActive = user?.subscriptionStatus === "active"
  const isTrialing = user?.trialEndsAt ? new Date(user.trialEndsAt) > new Date() : false
  const hasAccess = isAdmin || isActive || isTrialing

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      {!hasAccess && (
        <div className="bg-red-500/10 border-b border-red-500/20 px-6 py-3 text-center">
          <span className="text-sm text-red-400">
            Your free trial has ended.{" "}
            <a href="/billing" className="font-semibold text-[#f97316] hover:underline">
              Subscribe to continue using PropVault
            </a>
          </span>
        </div>
      )}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">{children}</main>
      <footer className="border-t border-white/[0.06] py-4 mt-8">
        <p className="text-center text-xs text-[#94a3b8]">
          <span className="text-white font-semibold">Prop</span><span className="text-[#f97316] font-semibold">Vault</span>
          {" "}&mdash; built and managed by{" "}
          <a href="https://mdaproperty.co.uk" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            MDA Property Solutions Ltd
          </a>
        </p>
      </footer>
    </div>
  )
}