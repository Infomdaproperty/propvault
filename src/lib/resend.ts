import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendComplianceAlert(
  to: string,
  propertyAddress: string,
  certType: string,
  daysUntilExpiry: number,
  expiryDate: Date
) {
  const formatted = expiryDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  await resend.emails.send({
    from: process.env.RESEND_FROM ?? "PropVault <noreply@mdaproperty.co.uk>",
    to,
    subject: `Action required: ${certType} expires in ${daysUntilExpiry} days`,
    html: `
      <p>Your <strong>${certType}</strong> certificate for <strong>${propertyAddress}</strong> expires on <strong>${formatted}</strong> (${daysUntilExpiry} days).</p>
      <p>Log in to PropVault to update the certificate details and avoid a compliance gap.</p>
    `,
  })
}
