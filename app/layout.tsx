import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Urmila Magdum - Technical Project Manager | PMP Certified",
  description:
    "Portfolio of Urmila Magdum, a PMP certified Technical Project Manager with 14+ years of IT experience in Agile, DevOps, Cloud, and Digital Transformation.",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
