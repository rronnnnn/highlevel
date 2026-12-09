import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], weight: ["400", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://highlevel.mk"),
  title: "404 — High Level",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={inter.className}>
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-center text-white">
        <h1 className="text-6xl font-extrabold">404</h1>
        <p className="text-white/60">This page doesn&apos;t exist.</p>
        <Link href="/" className="rounded-full border border-white px-6 py-3 text-sm uppercase tracking-[0.12em]">
          Back to High Level
        </Link>
      </body>
    </html>
  );
}
