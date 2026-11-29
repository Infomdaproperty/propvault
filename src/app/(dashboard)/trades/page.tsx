import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import Link from "next/link"
import { DeleteButton } from "@/components/delete-button"

export default async function TradesPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const trades = await prisma.tradesperson.findMany({
    where: { landlordId: session.user.id },
    orderBy: { name: "asc" },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Trades</h1>
        <Link
          href="/trades/new"
          className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
        >
          Add tradesperson
        </Link>
      </div>

      {trades.length === 0 ? (
        <p className="text-[#94a3b8]">No tradespeople added yet.</p>
      ) : (
        <div className="space-y-3">
          {trades.map((t) => (
            <div key={t.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] px-5 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-[#f97316] font-medium mt-0.5">{t.trade}</p>
                  {t.phone && <p className="text-sm text-[#94a3b8] mt-1">{t.phone}</p>}
                  {t.email && <p className="text-sm text-[#94a3b8]">{t.email}</p>}
                  {t.notes && <p className="text-sm text-[#94a3b8]/70 mt-1 italic">{t.notes}</p>}
                </div>
                <DeleteButton id={t.id} type="trade" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}