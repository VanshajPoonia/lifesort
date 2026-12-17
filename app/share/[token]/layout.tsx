import type React from "react"
import type { Metadata } from "next"

// Shared folders belong to the person who shared them, so search engines skip them.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function ShareLayout({ children }: { children: React.ReactNode }) {
  return children
}
