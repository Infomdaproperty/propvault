import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/sign-up", "/sign-in"], disallow: ["/dashboard", "/properties", "/tenants", "/compliance", "/expenses", "/billing", "/api/"] },
    ],
    sitemap: "https://mypropvault.co.uk/sitemap.xml",
  }
}