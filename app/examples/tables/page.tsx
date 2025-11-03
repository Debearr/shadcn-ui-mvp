import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { UsersTable } from "@/examples/tables/users-table"

export default function TablesPage() {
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
        <div className="mx-auto max-w-4xl space-y-8">
          <div>
            <h1 className="text-4xl font-bold">Data Tables</h1>
            <p className="text-muted-foreground mt-2">
              Powerful data tables with TanStack Table.
            </p>
          </div>

          <UsersTable />
        </div>
      </main>
    </div>
  )
}
