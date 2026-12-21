import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "OpenStudio — AI Video Creation",
  description:
    "Create cinematic videos with 250+ camera presets, start/end frames, and Aurora 2.0.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} ${geistMono.variable} ${robotoCondensed.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-ground text-ink font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
