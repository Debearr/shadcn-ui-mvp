import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { UserRegistrationForm } from "@/examples/forms/user-registration-form"

export default function FormsPage() {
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
        <div className="mx-auto max-w-2xl space-y-8">
          <div>
            <h1 className="text-4xl font-bold">Forms</h1>
            <p className="text-muted-foreground mt-2">
              Form validation with React Hook Form and Zod.
            </p>
          </div>

          <UserRegistrationForm />
        </div>
      </main>
    </div>
  )
}
