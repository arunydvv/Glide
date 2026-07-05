import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import localFont from 'next/font/local';

// Google Fonts — easy, built-in
export const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-jetbrains-mono',
    display: 'swap',
});

export const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-space-grotesk',
    display: 'swap',
});

// General Sans — not on Google Fonts, so it's a local font
// Download the .woff2 files from https://www.fontshare.com/fonts/general-sans
// and place them in /public/fonts/
export const generalSans = localFont({
    src: '../public/fonts/GeneralSans-Regular.woff2',
    weight: '400',
    variable: '--font-general-sans',
    display: 'swap',
});