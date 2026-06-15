import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geist = Geist({ subsets: ["latin-ext"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin-ext"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "LastBite",
  description: "LastBite customer, merchant, and admin workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${geist.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
