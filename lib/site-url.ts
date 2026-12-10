// Public host for canonicals, robots.txt and the sitemap. lifesort.vercel.app serves the same app.
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://lifesort.kreativvantage.com").replace(/\/$/, "")
