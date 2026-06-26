import type { Metadata } from "next";

import "./globals.css";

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
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
