import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { jetbrainsMono, spaceGrotesk, generalSans } from '@/font';

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Glide \u2014 AI-powered Instagram automation",
  description:
    "Glide automates Instagram conversations, captures leads, and closes sales with AI \u2014 built for agencies, coaches, and ecommerce brands.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${spaceGrotesk.variable} ${generalSans.variable}`} >
      <body className="antialiased">{children}</body>
    </html>
  )
}
