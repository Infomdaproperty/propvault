import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { resend } from "@/lib/resend"

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 })
  const { name, email, password } = parsed.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return NextResponse.json({ error: "Email already registered." }, { status: 409 })
  const passwordHash = await bcrypt.hash(password, 12)
  const trialEndsAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
  await prisma.user.create({ data: { name, email, passwordHash, role: "LANDLORD", trialEndsAt } })

  await resend.emails.send({
    from: process.env.RESEND_FROM!,
    to: email,
    subject: "Welcome to PropVault",
    html: `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f1f5f9;font-family:sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px;">
<table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
<tr><td style="background:#0d1a2d;padding:28px 32px;">
  <span style="font-size:22px;font-weight:700;color:#ffffff;">Prop</span><span style="font-size:22px;font-weight:700;color:#f97316;">Vault</span>
</td></tr>
<tr><td style="padding:32px;">
  <p style="margin:0 0 12px;font-size:18px;font-weight:600;color:#0d1a2d;">Welcome, ${name}!</p>
  <p style="margin:0 0 20px;color:#475569;font-size:15px;line-height:1.6;">Your PropVault account is ready. You have a 14-day free trial to explore all features.</p>
  <a href="https://mypropvault.co.uk/dashboard" style="display:inline-block;background:#f97316;color:#ffffff;text-decoration:none;border-radius:8px;padding:12px 28px;font-size:14px;font-weight:600;">Go to dashboard</a>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:28px 0;" />
  <p style="margin:0;color:#94a3b8;font-size:13px;">PropVault &middot; Property management for UK landlords</p>
</td></tr>
</table></td></tr></table>
</body></html>`,
  }).catch(() => null)

  return NextResponse.json({ ok: true }, { status: 201 })
}