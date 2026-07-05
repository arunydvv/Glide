import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { bricolage, inter, spaceMono } from "./font"
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Toaster } from "sonner";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Glide",
  description: "Generate Leads by automating Instagram",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en" suppressHydrationWarning
        className={`${bricolage.variable} ${inter.variable} ${spaceMono.variable}`}
      >
        <head />
        <body className="font-body">

          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster richColors position="top-right" />
          </ThemeProvider>


        </body>
      </html>
    </ClerkProvider>
    
  );
}
