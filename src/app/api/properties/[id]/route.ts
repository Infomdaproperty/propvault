import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { requireAccess } from "@/lib/access"

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAccess()
  if (error) return error
  const session = await auth()
  const { id } = await params
  const body = await req.json()
  const property = await prisma.property.findFirst({
    where: { id, landlordId: session!.user!.id! },
  })
  if (!property) return NextResponse.json({ error: "Not found." }, { status: 404 })
  const updated = await prisma.property.update({
    where: { id },
    data: { archived: body.archived ?? property.archived },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAccess()
  if (error) return error
  const session = await auth()
  const { id } = await params
  const property = await prisma.property.findFirst({
    where: { id, landlordId: session!.user!.id! },
  })
  if (!property) return NextResponse.json({ error: "Not found." }, { status: 404 })
  await prisma.property.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}