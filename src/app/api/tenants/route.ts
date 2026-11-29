import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  propertyId: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
})

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const tenancies = await prisma.tenancy.findMany({
    where: { landlordId: session.user.id },
    include: { tenant: true, property: true },
    orderBy: { startDate: "desc" },
  })
  return NextResponse.json(tenancies)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { name, email, phone, propertyId, startDate, endDate } = parsed.data
  const property = await prisma.property.findFirst({
    where: { id: propertyId, landlordId: session.user.id },
  })
  if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })
  const tenant = await prisma.tenant.create({
    data: {
      name,
      email,
      phone,
      tenancies: {
        create: {
          propertyId,
          landlordId: session.user.id,
          startDate: new Date(startDate),
          endDate: endDate ? new Date(endDate) : undefined,
        },
      },
    },
    include: { tenancies: true },
  })
  return NextResponse.json(tenant, { status: 201 })
}
