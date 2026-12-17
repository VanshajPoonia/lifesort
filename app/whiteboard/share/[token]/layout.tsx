import type React from "react"
import type { Metadata } from "next"

// Shared whiteboards belong to the person who shared them, so search engines skip them.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function WhiteboardShareLayout({ children }: { children: React.ReactNode }) {
  return children
}
