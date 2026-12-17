import type React from "react"
import type { Metadata } from "next"
import { lifesortStructuredData } from "@/lib/structured-data"

export const metadata: Metadata = {
  title: "LifeSort: Track Goals, Tasks and Finances in One Place",
  description:
    "Track goals, manage finances, organize tasks and build better habits. LifeSort brings clarity to your everyday chaos, with a calendar and an AI assistant.",
  alternates: { canonical: "/login" },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lifesortStructuredData()).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  )
}
