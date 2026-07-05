// app/fonts.ts
import { Bricolage_Grotesque, Inter, Space_Mono } from "next/font/google";

export const bricolage = Bricolage_Grotesque({
    subsets: ["latin"],
    variable: "--font-display",
    weight: ["400", "600", "700", "800"],
});

export const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    weight: ["400", "500"],
});

export const spaceMono = Space_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    weight: ["400", "700"],
});