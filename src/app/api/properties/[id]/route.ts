import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"

const updateSchema = z.object({
  address: z.string().min(1).optional(),
  type: z.enum(["DETACHED", "SEMI_DETACHED", "TERRACED", "FLAT", "HMO", "OTHER"]).optional(),
  rooms: z.number().int().min(1).optional(),
  archived: z.boolean().optional(),
})

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const { id } = await params
  const property = await prisma.property.findFirst({
    where: { id, landlordId: session.user.id },
    include: {
      complianceItems: { orderBy: { type: "asc" } },
      tenancies: { include: { tenant: true }, orderBy: { startDate: "desc" } },
      expenses: { orderBy: { date: "desc" } },
    },
  })
  if (!property) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(property)
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const { id } = await params
  const body = await req.json()
  const parsed = updateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const property = await prisma.property.updateMany({
    where: { id, landlordId: session.user.id },
    data: parsed.data,
  })
  if (property.count === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
