"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet"
import { cn } from "@/lib/utils"


const NAV_LINKS = [
    { label: "Product", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Templates", href: "/templates" },
    { label: "Resources", href: "/blog" },
] as const

export function SiteNavbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 8)
        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4">
            <div
                className={cn(
                    "flex w-full items-center justify-between transition-all duration-300 ease-out",
                    isScrolled
                        ? "mt-3 max-w-5xl rounded-2xl border border-border bg-background/80 px-4 py-2.5 shadow-sm backdrop-blur-md"
                        : "mt-0 max-w-7xl border border-transparent bg-transparent px-6 py-5"
                )}
            >
                <Link
                    href="/"
                    className="flex items-center gap-2 text-foreground"
                    aria-label="Glide home"
                >
                    <GlideLogomark className="h-6 w-6" />
                    <span className="text-base font-semibold tracking-tight">
                        Glide
                    </span>
                </Link>

                <nav
                    className="hidden items-center gap-8 md:flex"
                    aria-label="Main navigation"
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <Link
                        href="/login"
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Log in
                    </Link>
                    <Button asChild size="sm">
                        <Link href="/signup">Start free trial</Link>
                    </Button>
                </div>

                <div className="flex items-center gap-2 md:hidden">
                    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Open menu"
                                className="shrink-0"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-full max-w-xs">
                            <nav
                                className="mt-10 flex flex-col gap-1"
                                aria-label="Mobile navigation"
                            >
                                {NAV_LINKS.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </nav>
                            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
                                <Link
                                    href="/login"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-center text-sm font-medium text-muted-foreground"
                                >
                                    Log in
                                </Link>
                                <Button asChild size="lg">
                                    <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                                        Start free trial
                                    </Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    )
}

function GlideLogomark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M4 14.5C4 9.80558 7.80558 6 12.5 6C15.5 6 18 7.5 19.5 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M20 9.5C20 14.1944 16.1944 18 11.5 18C8.5 18 6 16.5 4.5 14"
                stroke="#4F46E5"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    )
}
