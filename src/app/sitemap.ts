import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://mypropvault.co.uk", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://mypropvault.co.uk/sign-up", lastModified: new Date(), changeFrequency: "yearly", priority: 0.8 },
    { url: "https://mypropvault.co.uk/sign-in", lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: "https://mypropvault.co.uk/terms", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://mypropvault.co.uk/privacy", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ]
}