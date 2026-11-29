import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

export async function requireAccess(): Promise<
  { userId: string; error?: never } | { userId?: never; error: NextResponse }
> {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: "Unauthorised" }, { status: 401 }) }
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, subscriptionStatus: true, trialEndsAt: true },
  })
  const isAdmin = user?.role === "ADMIN"
  const isActive = user?.subscriptionStatus === "active"
  const isTrialing = user?.trialEndsAt ? new Date(user.trialEndsAt) > new Date() : false
  if (!isAdmin && !isActive && !isTrialing) {
    return { error: NextResponse.json({ error: "Subscription required" }, { status: 402 }) }
  }
  return { userId: session.user.id }
}