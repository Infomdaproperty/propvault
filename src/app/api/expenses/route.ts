import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"

const schema = z.object({
  propertyId: z.string().min(1),
  category: z.enum(["MAINTENANCE", "INSURANCE", "MORTGAGE", "LETTING_FEES", "UTILITIES", "COUNCIL_TAX", "LEGAL", "REFURBISHMENT", "OTHER"]).default("OTHER"),
  amount: z.number().positive(),
  date: z.string().min(1),
  description: z.string().optional(),
  photoUrl: z.string().url().optional(),
})

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const expenses = await prisma.expense.findMany({
    where: { landlordId: session.user.id },
    include: { property: true },
    orderBy: { date: "desc" },
  })
  return NextResponse.json(expenses)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { propertyId, category, amount, date, description, photoUrl } = parsed.data
  const property = await prisma.property.findFirst({
    where: { id: propertyId, landlordId: session.user.id },
  })
  if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })
  const expense = await prisma.expense.create({
    data: {
      propertyId,
      landlordId: session.user.id,
      category,
      amount,
      date: new Date(date),
      description,
      photoUrl,
    },
  })
  return NextResponse.json(expense, { status: 201 })
}
