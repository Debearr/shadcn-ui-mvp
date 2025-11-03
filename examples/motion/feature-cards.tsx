"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "🎨 Theming",
    description: "Light and dark mode with instant theme switching.",
    accent: "hsl(var(--chart-1))",
  },
  {
    title: "♿ Accessible",
    description: "Radix UI primitives provide accessible foundations.",
    accent: "hsl(var(--chart-2))",
  },
  {
    title: "⚡️ Modern",
    description: "Runs on Next.js 16 and React 19 for streaming UIs.",
    accent: "hsl(var(--chart-3))",
  },
]

export function FeatureCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08, type: "spring", stiffness: 120, damping: 16 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                aria-hidden="true"
                className="h-1.5 w-16 rounded-full"
                style={{ background: feature.accent }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              />
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

