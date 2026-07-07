import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movie Explorer",
  description: "Browse and search trending movies with a clean and minimal interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased h-full`}>
      <body className="flex min-h-screen flex-col bg-white text-text-main font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <footer className="border-t border-gray-100 py-6 text-center text-xs text-text-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            &copy; {new Date().getFullYear()} Movie Explorer. Built with Next.js.
          </div>
        </footer>
      </body>
    </html>
  );
}

