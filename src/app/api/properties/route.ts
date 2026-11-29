import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"
import { ComplianceType } from "@prisma/client"

const schema = z.object({
  address: z.string().min(1),
  type: z.enum(["DETACHED", "SEMI_DETACHED", "TERRACED", "FLAT", "HMO", "OTHER"]).default("OTHER"),
  rooms: z.number().int().min(1).default(1),
})

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const properties = await prisma.property.findMany({
    where: { landlordId: session.user.id, archived: false },
    include: { complianceItems: true, tenancies: { include: { tenant: true } } },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(properties)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { address, type, rooms } = parsed.data
  const complianceTypes: ComplianceType[] = [
    "EPC", "GAS_SAFETY", "EICR", "PAT", "FIRE_ALARM", "LEGIONELLA",
  ]
  const property = await prisma.property.create({
    data: {
      address,
      type,
      rooms,
      landlordId: session.user.id,
      complianceItems: {
        create: complianceTypes.map((t) => ({ type: t, status: "RED" })),
      },
    },
    include: { complianceItems: true },
  })
  return NextResponse.json(property, { status: 201 })
}
