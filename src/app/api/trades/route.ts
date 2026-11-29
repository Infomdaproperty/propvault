import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAccess } from "@/lib/access"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1),
  trade: z.string().min(1),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  notes: z.string().optional(),
})

export async function GET() {
  const { userId, error } = await requireAccess()
  if (error) return error
  const trades = await prisma.tradesperson.findMany({
    where: { landlordId: userId },
    orderBy: { name: "asc" },
  })
  return NextResponse.json(trades)
}

export async function POST(req: Request) {
  const { userId, error } = await requireAccess()
  if (error) return error
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { name, trade, phone, email, notes } = parsed.data
  const tradesperson = await prisma.tradesperson.create({
    data: { name, trade, phone: phone || null, email: email || null, notes: notes || null, landlordId: userId },
  })
  return NextResponse.json(tradesperson, { status: 201 })
}