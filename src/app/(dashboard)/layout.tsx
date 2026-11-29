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
    <div>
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
      <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
    </div>
  )
}