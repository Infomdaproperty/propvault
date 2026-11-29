import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0d1a2d] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-5xl font-bold text-white mb-2">404</span>
      <p className="text-[#94a3b8] mb-6">That page does not exist.</p>
      <Link
        href="/dashboard"
        className="bg-[#f97316] hover:bg-[#ea6a08] text-white rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors"
      >
        Back to dashboard
      </Link>
    </div>
  )
}