import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { requireAccess } from "@/lib/access"
import { z } from "zod"

const updateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["RED", "AMBER", "GREEN"]).optional(),
  expiryDate: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
})

export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const url = new URL(req.url)
  const propertyId = url.searchParams.get("propertyId")
  const items = await prisma.complianceItem.findMany({
    where: {
      property: { landlordId: session.user.id },
      ...(propertyId ? { propertyId } : {}),
    },
    include: { property: true },
    orderBy: [{ propertyId: "asc" }, { type: "asc" }],
  })
  return NextResponse.json(items)
}

export async function PATCH(req: Request) {
  const { error } = await requireAccess()
  if (error) return error
  const session = await auth()
  const body = await req.json()
  const parsed = updateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { id, status, expiryDate, notes } = parsed.data
  const item = await prisma.complianceItem.findFirst({
    where: { id, property: { landlordId: session!.user!.id! } },
  })
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 })
  const updated = await prisma.complianceItem.update({
    where: { id },
    data: {
      ...(status !== undefined ? { status } : {}),
      ...(expiryDate !== undefined ? { expiryDate: expiryDate ? new Date(expiryDate) : null } : {}),
      ...(notes !== undefined ? { notes } : {}),
    },
  })
  return NextResponse.json(updated)
}