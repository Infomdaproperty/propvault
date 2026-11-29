import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { PropertyActions } from "@/components/property-actions"

function ragColour(status: string) {
  if (status === "GREEN") return "bg-green-500/15 text-green-400 border border-green-500/20"
  if (status === "AMBER") return "bg-amber-500/15 text-amber-400 border border-amber-500/20"
  return "bg-red-500/15 text-red-400 border border-red-500/20"
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return null
  const { id } = await params

  const property = await prisma.property.findFirst({
    where: { id, landlordId: session.user.id },
    include: {
      complianceItems: { orderBy: { type: "asc" } },
      tenancies: { include: { tenant: true }, orderBy: { startDate: "desc" } },
      expenses: { orderBy: { date: "desc" }, take: 5 },
    },
  })

  if (!property) notFound()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/properties" className="text-sm text-[#94a3b8] hover:text-[#f97316] transition-colors">
            Properties
          </Link>
          <h1 className="text-2xl font-bold text-white mt-1">{property.address}</h1>
          <p className="text-[#94a3b8] text-sm">
            {property.type.replace(/_/g, " ")}, {property.rooms} {property.rooms === 1 ? "room" : "rooms"}
            {property.archived && <span className="ml-2 text-amber-400 text-xs font-medium">(Archived)</span>}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          <Link
            href={`/properties/${id}/edit`}
            className="border border-white/10 text-[#94a3b8] hover:text-[#e2e8f0] hover:border-white/20 rounded-[8px] px-4 py-2 text-sm transition-colors"
          >
            Edit
          </Link>
          <Link
            href={`/tenants/new?propertyId=${id}`}
            className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
          >
            Add tenant
          </Link>
          <PropertyActions id={id} archived={property.archived} />
        </div>
      </div>

      <section>
        <h2 className="text-base font-semibold text-white mb-3">Compliance</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {property.complianceItems.map((item) => (
            <div key={item.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e2e8f0]">{item.type.replace(/_/g, " ")}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${ragColour(item.status)}`}>
                  {item.status}
                </span>
              </div>
              {item.expiryDate ? (
                <p className="text-xs text-[#94a3b8]">
                  Expires {new Date(item.expiryDate).toLocaleDateString("en-GB")}
                </p>
              ) : (
                <p className="text-xs text-[#94a3b8]/60">No expiry date set</p>
              )}
            </div>
          ))}
        </div>
        <Link href="/compliance" className="text-sm text-[#f97316] hover:text-[#ea6a08] transition-colors mt-3 inline-block">
          Update compliance records
        </Link>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white mb-3">Tenants</h2>
        {property.tenancies.length === 0 ? (
          <p className="text-[#94a3b8] text-sm">No tenants yet.</p>
        ) : (
          <div className="space-y-2">
            {property.tenancies.map((t) => (
              <div key={t.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] px-4 py-3 text-sm">
                <p className="font-medium text-white">{t.tenant.name}</p>
                <p className="text-[#94a3b8]">{t.tenant.email}</p>
                <p className="text-[#94a3b8]/60 text-xs mt-1">
                  From {new Date(t.startDate).toLocaleDateString("en-GB")}
                  {t.endDate ? ` to ${new Date(t.endDate).toLocaleDateString("en-GB")}` : " (ongoing)"}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-white">Recent expenses</h2>
          <Link href={`/expenses/new?propertyId=${id}`} className="text-sm text-[#f97316] hover:text-[#ea6a08] transition-colors">
            Log expense
          </Link>
        </div>
        {property.expenses.length === 0 ? (
          <p className="text-[#94a3b8] text-sm">No expenses logged.</p>
        ) : (
          <div className="space-y-2">
            {property.expenses.map((e) => (
              <div key={e.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] px-4 py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-white">{e.category.replace(/_/g, " ")}</p>
                  {e.description && <p className="text-[#94a3b8]">{e.description}</p>}
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">&pound;{Number(e.amount).toFixed(2)}</p>
                  <p className="text-[#94a3b8] text-xs">{new Date(e.date).toLocaleDateString("en-GB")}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <Link href="/expenses" className="text-sm text-[#f97316] hover:text-[#ea6a08] transition-colors mt-3 inline-block">
          View all expenses
        </Link>
      </section>
    </div>
  )
}