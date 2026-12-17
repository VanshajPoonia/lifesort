import { SITE_URL } from "@/lib/site-url"

// Only what the sign in page says. The site doesn't name its maker, so there is no publisher.
export function lifesortStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#app`,
    name: "LifeSort",
    url: `${SITE_URL}/login`,
    description:
      "Track goals, manage finances, organize tasks, and build better habits. LifeSort brings clarity to your everyday chaos.",
    applicationCategory: "LifestyleApplication",
    featureList: ["Goals", "Finance", "Calendar", "AI Assistant"],
  }
}
