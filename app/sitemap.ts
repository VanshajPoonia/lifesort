import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site-url"

// Only the signed-out pages. "/" sends signed-out visitors to /login.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/login", "/register"].map((path) => ({ url: `${SITE_URL}${path}` }))
}
