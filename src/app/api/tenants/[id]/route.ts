import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { requireAccess } from "@/lib/access"

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAccess()
  if (error) return error
  const session = await auth()
  const { id } = await params
  const tenancy = await prisma.tenancy.findFirst({
    where: { id, landlordId: session!.user!.id! },
  })
  if (!tenancy) return NextResponse.json({ error: "Not found." }, { status: 404 })
  await prisma.tenancy.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}