import { Bevan, JetBrains_Mono } from 'next/font/google';
import localFont from 'next/font/local';

// Google Fonts — easy, built-in
export const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-jetbrains-mono',
    display: 'swap',
});

// Bevan
export const bevan = Bevan({
    subsets: ['latin'],
    weight: '400', // Bevan only has one weight
    variable: '--font-bevan',
    display: 'swap',
});

// General Sans — local font
export const generalSans = localFont({
    src: '../public/fonts/GeneralSans-Regular.woff2',
    weight: '400',
    variable: '--font-general-sans',
    display: 'swap',
});