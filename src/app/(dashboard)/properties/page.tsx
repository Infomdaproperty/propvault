import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import Link from "next/link"

export default async function PropertiesPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const properties = await prisma.property.findMany({
    where: { landlordId: session.user.id, archived: false },
    include: {
      complianceItems: true,
      tenancies: { include: { tenant: true } },
    },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Properties</h1>
        <Link
          href="/properties/new"
          className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
        >
          Add property
        </Link>
      </div>

      {properties.length === 0 ? (
        <p className="text-[#94a3b8]">No properties yet. Add your first one.</p>
      ) : (
        <div className="space-y-3">
          {properties.map((p) => {
            const redCount = p.complianceItems.filter((c) => c.status === "RED").length
            const activeTenant = p.tenancies.find((t) => !t.endDate || new Date(t.endDate) > new Date())
            return (
              <Link
                key={p.id}
                href={`/properties/${p.id}`}
                className="block bg-[#152235] rounded-[10px] border border-white/[0.08] px-5 py-4 hover:bg-[#1e3045] hover:border-white/[0.12] transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-white">{p.address}</p>
                    <p className="text-sm text-[#94a3b8] mt-0.5">
                      {p.type.replace(/_/g, " ")}, {p.rooms} {p.rooms === 1 ? "room" : "rooms"}
                    </p>
                  </div>
                  <div className="text-right text-sm flex flex-col items-end gap-1">
                    {redCount > 0 && (
                      <span className="bg-red-500/15 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-xs font-medium">
                        {redCount} compliance {redCount === 1 ? "issue" : "issues"}
                      </span>
                    )}
                    {activeTenant && (
                      <p className="text-[#94a3b8] text-xs">Tenant: {activeTenant.tenant.name}</p>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
