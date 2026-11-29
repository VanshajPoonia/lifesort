"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"

// Shown when a page breaks while it loads. Nothing the person typed is lost on the server.
export default function RouteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Something went wrong on our side</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This page didn&apos;t load. Try again. If it keeps happening, go back to Today and come back in a few minutes.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Button className="h-11" onClick={reset}>Try again</Button>
          <Button asChild variant="outline" className="h-11">
            <Link href="/">Back to Today</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
