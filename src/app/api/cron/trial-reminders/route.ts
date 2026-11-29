import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { resend } from "@/lib/resend"

export async function GET(req: Request) {
  const auth = req.headers.get("authorization")
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  }

  const now = new Date()
  const sent: string[] = []

  for (const days of [7, 3, 1]) {
    const start = new Date(now)
    start.setUTCHours(0, 0, 0, 0)
    start.setDate(start.getDate() + days)
    const end = new Date(start)
    end.setDate(end.getDate() + 1)

    const users = await prisma.user.findMany({
      where: {
        trialEndsAt: { gte: start, lt: end },
        subscriptionStatus: { not: "active" },
      },
      select: { id: true, email: true, name: true, trialEndsAt: true },
    })

    for (const user of users) {
      const label = days === 1 ? "tomorrow" : `in ${days} days`
      await resend.emails.send({
        from: process.env.RESEND_FROM!,
        to: user.email,
        subject: `Your PropVault trial ends ${label}`,
        html: `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f1f5f9;font-family:sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px;">
<table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
<tr><td style="background:#0d1a2d;padding:28px 32px;">
  <span style="font-size:22px;font-weight:700;color:#ffffff;">Prop</span><span style="font-size:22px;font-weight:700;color:#f97316;">Vault</span>
</td></tr>
<tr><td style="padding:32px;">
  <p style="margin:0 0 12px;font-size:18px;font-weight:600;color:#0d1a2d;">Your trial ends ${label}</p>
  <p style="margin:0 0 20px;color:#475569;font-size:15px;line-height:1.6;">Hi ${user.name ?? "there"}, your PropVault free trial expires ${label}. Subscribe now to keep full access to your properties, compliance tracking and expenses.</p>
  <a href="https://mypropvault.co.uk/billing" style="display:inline-block;background:#f97316;color:#ffffff;text-decoration:none;border-radius:8px;padding:12px 28px;font-size:14px;font-weight:600;">Subscribe now</a>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:28px 0;" />
  <p style="margin:0;color:#94a3b8;font-size:13px;">PropVault &middot; Property management for UK landlords</p>
</td></tr>
</table></td></tr></table>
</body></html>`,
      }).catch(() => null)
      sent.push(user.email)
    }
  }

  return NextResponse.json({ ok: true, sent })
}