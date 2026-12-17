import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Create Your LifeSort Account, Free to Start",
  description:
    "LifeSort helps you stay organized, focused and on track. Free to start, no credit card required. Get started in less than a minute.",
  alternates: { canonical: "/register" },
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
