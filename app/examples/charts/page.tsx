import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { OverviewCharts } from "@/examples/charts/overview-charts"

export default function ChartsPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            UI Components MVP
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <h1 className="text-4xl font-bold">Charts</h1>
            <p className="text-muted-foreground mt-2">
              Beautiful charts built with Recharts.
            </p>
          </div>

          <OverviewCharts />
        </div>
      </main>
    </div>
  )
}
