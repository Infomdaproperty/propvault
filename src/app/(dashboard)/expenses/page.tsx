import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import Link from "next/link"
import Image from "next/image"
import { DeleteButton } from "@/components/delete-button"

export default async function ExpensesPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const expenses = await prisma.expense.findMany({
    where: { landlordId: session.user.id },
    include: { property: true },
    orderBy: { date: "desc" },
  })

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Expenses</h1>
          <p className="text-sm text-[#94a3b8] mt-0.5">
            Total: &pound;{total.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <Link
          href="/expenses/new"
          className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-4 py-2 text-sm font-semibold transition-colors"
        >
          Log expense
        </Link>
      </div>

      {expenses.length === 0 ? (
        <p className="text-[#94a3b8]">No expenses logged yet.</p>
      ) : (
        <div className="space-y-3">
          {expenses.map((e) => (
            <div key={e.id} className="bg-[#152235] rounded-[10px] border border-white/[0.08] px-5 py-4 flex items-start gap-4">
              {e.photoUrl && (
                <Image
                  src={e.photoUrl}
                  alt="Receipt"
                  width={64}
                  height={64}
                  className="rounded-[8px] object-cover flex-shrink-0 border border-white/10"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-white">{e.category.replace(/_/g, " ")}</p>
                    <p className="text-sm text-[#94a3b8]">{e.property.address}</p>
                    {e.description && <p className="text-sm text-[#94a3b8] mt-0.5">{e.description}</p>}
                  </div>
                  <div className="text-right ml-4 flex-shrink-0 flex flex-col items-end gap-2">
                    <p className="font-bold text-white">&pound;{Number(e.amount).toFixed(2)}</p>
                    <p className="text-xs text-[#94a3b8]">
                      {new Date(e.date).toLocaleDateString("en-GB")}
                    </p>
                    <DeleteButton id={e.id} type="expense" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}