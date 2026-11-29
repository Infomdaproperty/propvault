import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import Link from "next/link"

function ragColour(status: string) {
  if (status === "GREEN") return "bg-green-500/15 text-green-400 border border-green-500/20"
  if (status === "AMBER") return "bg-amber-500/15 text-amber-400 border border-amber-500/20"
  return "bg-red-500/15 text-red-400 border border-red-500/20"
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const [properties, tenancies, expenses, complianceAlerts] = await Promise.all([
    prisma.property.count({ where: { landlordId: session.user.id, archived: false } }),
    prisma.tenancy.count({ where: { landlordId: session.user.id } }),
    prisma.expense.aggregate({
      where: { landlordId: session.user.id },
      _sum: { amount: true },
    }),
    prisma.complianceItem.findMany({
      where: {
        property: { landlordId: session.user.id },
        status: { not: "GREEN" },
      },
      include: { property: true },
      orderBy: [{ status: "asc" }, { expiryDate: "asc" }],
      take: 10,
    }),
  ])

  const totalSpend = Number(expenses._sum.amount ?? 0)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Properties" value={properties} href="/properties" />
        <StatCard label="Tenancies" value={tenancies} href="/tenants" />
        <StatCard label="Total spend" value={`£${totalSpend.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`} href="/expenses" />
        <StatCard label="Compliance issues" value={complianceAlerts.length} href="/compliance" alert={complianceAlerts.length > 0} />
      </div>

      <h2 className="text-base font-semibold text-white mb-3">Compliance alerts</h2>
      {complianceAlerts.length === 0 ? (
        <p className="text-[#94a3b8] text-sm">All certificates are up to date.</p>
      ) : (
        <div className="space-y-2">
          {complianceAlerts.map((item) => (
            <div key={item.id} className="flex items-center gap-3 bg-[#152235] rounded-[10px] border border-white/[0.08] px-4 py-3 text-sm">
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${ragColour(item.status)}`}>
                {item.status}
              </span>
              <span className="font-medium text-[#e2e8f0]">{item.property.address}</span>
              <span className="text-[#94a3b8]">{item.type.replace(/_/g, " ")}</span>
              {item.expiryDate && (
                <span className="ml-auto text-[#94a3b8]">
                  Expires {new Date(item.expiryDate).toLocaleDateString("en-GB")}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, href, alert }: { label: string; value: string | number; href: string; alert?: boolean }) {
  return (
    <Link
      href={href}
      className="bg-[#152235] rounded-[10px] border border-white/[0.08] p-5 hover:bg-[#1e3045] hover:border-white/[0.12] transition-all"
    >
      <p className="text-xs text-[#94a3b8] mb-2 uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold ${alert ? "text-[#f97316]" : "text-white"}`}>{value}</p>
    </Link>
  )
}
