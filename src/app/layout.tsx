import type { Metadata } from "next"
import { jetbrainsMono, bevan, generalSans } from '@/font';
import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Glide — AI-powered Instagram automation",
  description:
    "Glide automates Instagram conversations, captures leads, and closes sales with AI — built for agencies, coaches, and ecommerce brands.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${jetbrainsMono.variable} ${bevan.variable} ${generalSans.variable}`}>
        <body className="antialiased">{children}</body>
      </html>
    </ClerkProvider>
  )
}