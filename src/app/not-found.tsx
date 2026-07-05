"use client"
import Link from "next/link"
import FuzzyText from "@/components/ui/FuzzyText"

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-center">
            <FuzzyText
                fontSize="clamp(4rem, 15vw, 12rem)"
                fontWeight={900}
                color="#fff"
                baseIntensity={0.15}
                hoverIntensity={0.4}
                enableHover
            >
                404
            </FuzzyText>

            <p className="max-w-md text-lg text-white/70">
                This page doesn&apos;t exist — it may have been moved or removed.
            </p>

            <Link
                href="/"
                className="mt-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
                Back to home
            </Link>
        </div>
    )
}
