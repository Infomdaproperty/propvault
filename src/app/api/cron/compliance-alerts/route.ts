import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { resend } from "@/lib/resend"

const THRESHOLDS = [60, 30, 7]

function daysFromNow(days: number) {
  const start = new Date()
  start.setUTCHours(0, 0, 0, 0)
  start.setDate(start.getDate() + days)
  const end = new Date(start)
  end.setDate(end.getDate() + 1)
  return { start, end }
}

function certLabel(type: string) {
  const labels: Record<string, string> = {
    EPC: "EPC",
    GAS_SAFETY: "Gas Safety Certificate",
    EICR: "EICR",
    PAT: "PAT Test",
    FIRE_ALARM: "Fire Alarm Certificate",
    LEGIONELLA: "Legionella Risk Assessment",
  }
  return labels[type] ?? type.replace(/_/g, " ")
}

export async function GET(req: Request) {
  const auth = req.headers.get("authorization")
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  }

  const sent: string[] = []

  for (const days of THRESHOLDS) {
    const { start, end } = daysFromNow(days)

    const items = await prisma.complianceItem.findMany({
      where: { expiryDate: { gte: start, lt: end } },
      include: {
        property: {
          include: { landlord: { select: { email: true, name: true } } },
        },
      },
    })

    for (const item of items) {
      const { email, name } = item.property.landlord
      const label = certLabel(item.type)
      const expiryFormatted = new Date(item.expiryDate!).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })

      await resend.emails.send({
        from: process.env.RESEND_FROM!,
        to: email,
        subject: `PropVault: ${label} expires in ${days} days`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#1e293b">
            <div style="background:#0d1a2d;padding:24px 32px;border-radius:8px 8px 0 0">
              <span style="font-size:20px;font-weight:700;color:#fff">Prop</span><span style="font-size:20px;font-weight:700;color:#f97316">Vault</span>
            </div>
            <div style="border:1px solid #e2e8f0;border-top:none;padding:32px;border-radius:0 0 8px 8px">
              <p style="margin:0 0 8px">Hi ${name ?? "there"},</p>
              <p style="margin:0 0 24px;color:#475569">This is a reminder that your <strong>${label}</strong> for the property below is due to expire in <strong>${days} days</strong>.</p>
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:16px 20px;margin-bottom:24px">
                <p style="margin:0 0 4px;font-weight:600">${item.property.address}</p>
                <p style="margin:0;color:#64748b;font-size:14px">Expiry date: ${expiryFormatted}</p>
              </div>
              <p style="margin:0 0 24px;color:#475569;font-size:14px">Please arrange renewal before the expiry date to remain compliant.</p>
              <a href="https://mypropvault.co.uk/compliance" style="display:inline-block;background:#f97316;color:#fff;text-decoration:none;padding:12px 24px;border-radius:6px;font-weight:600;font-size:14px">View Compliance Dashboard</a>
              <p style="margin:32px 0 0;color:#94a3b8;font-size:12px">PropVault by MDA Property Solutions Ltd &middot; You are receiving this because you have properties tracked in PropVault.</p>
            </div>
          </div>
        `,
      })

      sent.push(`${email} - ${label} - ${days}d`)
    }
  }

  return NextResponse.json({ ok: true, sent })
}