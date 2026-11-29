import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { resend } from "@/lib/resend"
import { z } from "zod"
import { randomBytes } from "crypto"

const schema = z.object({ email: z.string().email() })

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ ok: true })

  const { email } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ ok: true })

  const token = randomBytes(32).toString("hex")
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000)

  await prisma.passwordResetToken.deleteMany({ where: { email } })
  await prisma.passwordResetToken.create({ data: { token, email, expiresAt } })

  const resetUrl = `${process.env.NEXTAUTH_URL ?? "https://mypropvault.co.uk"}/reset-password?token=${token}`

  await resend.emails.send({
    from: process.env.RESEND_FROM!,
    to: email,
    subject: "PropVault: reset your password",
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
        <div style="background:#0d1a2d;padding:24px 32px;border-radius:8px 8px 0 0">
          <span style="font-size:20px;font-weight:700;color:#fff">Prop</span><span style="font-size:20px;font-weight:700;color:#f97316">Vault</span>
        </div>
        <div style="border:1px solid #e2e8f0;border-top:none;padding:32px;border-radius:0 0 8px 8px">
          <p style="margin:0 0 16px">We received a request to reset your PropVault password.</p>
          <a href="${resetUrl}" style="display:inline-block;background:#f97316;color:#fff;text-decoration:none;padding:12px 24px;border-radius:6px;font-weight:600;font-size:14px">Reset password</a>
          <p style="margin:24px 0 0;color:#94a3b8;font-size:12px">This link expires in 1 hour. If you did not request a reset, ignore this email.</p>
        </div>
      </div>
    `,
  })

  return NextResponse.json({ ok: true })
}