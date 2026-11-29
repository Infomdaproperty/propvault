import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL("https://mypropvault.co.uk"),
  title: { default: "PropVault", template: "%s | PropVault" },
  description: "Property management software for UK landlords. Track compliance, tenants, and expenses in one place.",
  keywords: ["property management", "UK landlord", "compliance tracking", "rental software", "HMO software"],
  openGraph: {
    title: "PropVault",
    description: "Property management software for UK landlords.",
    url: "https://mypropvault.co.uk",
    siteName: "PropVault",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "PropVault",
    description: "Property management software for UK landlords.",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#0d1a2d] text-[#e2e8f0]">{children}</body>
    </html>
  )
}