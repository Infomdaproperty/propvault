import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import Link from "next/link"
import { DeleteButton } from "@/components/delete-button"

export default async function TenantsPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const tenancies = await prisma.tenancy.findMany({
    where: { landlordId: session.user.id },
    include: { tenant: true, property: true },
    orderBy: { startDate: "desc" },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Tenants</h1>
        <Link
          href="/tenants/new"
          className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
        >
          Add tenant
        </Link>
      </div>

      {tenancies.length === 0 ? (
        <p className="text-[#94a3b8]">No tenants yet.</p>
      ) : (
        <div className="space-y-3">
          {tenancies.map((t) => (
            <div key={t.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] px-5 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-white">{t.tenant.name}</p>
                  <p className="text-sm text-[#94a3b8]">{t.tenant.email}</p>
                  {t.tenant.phone && <p className="text-sm text-[#94a3b8]">{t.tenant.phone}</p>}
                </div>
                <div className="text-right text-sm flex flex-col items-end gap-2">
                  <Link
                    href={`/properties/${t.property.id}`}
                    className="font-medium text-[#f97316] hover:text-[#ea6a08] transition-colors"
                  >
                    {t.property.address}
                  </Link>
                  <p className="text-[#94a3b8] text-xs">
                    From {new Date(t.startDate).toLocaleDateString("en-GB")}
                    {t.endDate ? ` to ${new Date(t.endDate).toLocaleDateString("en-GB")}` : " (ongoing)"}
                  </p>
                  <DeleteButton id={t.id} type="tenancy" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}