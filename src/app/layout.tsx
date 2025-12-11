import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js App Router + TypeScript + Tailwind",
  description: "A modern Next.js 14 application with App Router, TypeScript, and Tailwind CSS",
  keywords: ["Next.js", "TypeScript", "Tailwind CSS", "App Router"],
  authors: [{ name: "Development Team" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
