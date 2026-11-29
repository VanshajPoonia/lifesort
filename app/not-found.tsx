import Link from "next/link"

import { Button } from "@/components/ui/button"

export const metadata = { title: "Page not found | LifeSort" }

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">We can&apos;t find that page</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The link may be old or mistyped. Your things are safe. Head back to Today to keep going.
        </p>
        <Button asChild className="mt-6 h-11">
          <Link href="/">Back to Today</Link>
        </Button>
      </div>
    </main>
  )
}
