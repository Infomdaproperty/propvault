import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { requireAccess } from "@/lib/access"

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAccess()
  if (error) return error
  const session = await auth()
  const { id } = await params
  const trade = await prisma.tradesperson.findFirst({
    where: { id, landlordId: session!.user!.id! },
  })
  if (!trade) return NextResponse.json({ error: "Not found." }, { status: 404 })
  await prisma.tradesperson.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}