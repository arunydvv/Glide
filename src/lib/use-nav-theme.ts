"use client"

import * as React from "react"

export type NavTheme = "light" | "dark"

/**
 * Watches every element marked with `data-nav-theme="light" | "dark"` and
 * reports whichever one currently sits directly behind the fixed navbar.
 *
 * Works by observing a thin horizontal intersection band positioned exactly
 * at the navbar's vertical offset, rather than tracking scroll position
 * manually — this stays correct even if section heights change.
 */
export function useNavTheme(navHeight: number = 72): NavTheme {
    const [theme, setTheme] = React.useState<NavTheme>("light")

    React.useEffect(() => {
        const sections = Array.from(
            document.querySelectorAll<HTMLElement>("[data-nav-theme]")
        )
        if (sections.length === 0) return

        let observer: IntersectionObserver

        const createObserver = () => {
            const bandBottom = Math.max(window.innerHeight - navHeight - 1, 0)

            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const value = entry.target.getAttribute(
                                "data-nav-theme"
                            ) as NavTheme | null
                            if (value === "light" || value === "dark") setTheme(value)
                        }
                    })
                },
                {
                    root: null,
                    rootMargin: `-${navHeight}px 0px -${bandBottom}px 0px`,
                    threshold: 0,
                }
            )

            sections.forEach((section) => observer.observe(section))
        }

        createObserver()

        const handleResize = () => {
            observer.disconnect()
            createObserver()
        }

        window.addEventListener("resize", handleResize)
        return () => {
            observer.disconnect()
            window.removeEventListener("resize", handleResize)
        }
    }, [navHeight])

    return theme
}