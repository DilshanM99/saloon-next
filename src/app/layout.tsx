import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SaloonNext | Premium Hair & Styling",
  description: "Book high-end grooming and styling appointments online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 font-sans">
        {/* Glassmorphic Navigation Header */}
        <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight text-amber-500 hover:text-amber-400 transition-colors">
              Saloon<span className="text-zinc-100">Next</span>
            </Link>
            
            <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
              <Link href="/" className="hover:text-zinc-100 transition-colors">Home</Link>
              <Link href="/reviews" className="hover:text-zinc-100 transition-colors">Reviews</Link>
              <Link href="/booking" className="hover:text-zinc-100 transition-colors">Booking</Link>
              <Link 
                href="/admin" 
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 py-2 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-amber-500/25"
              >
                Admin
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-12">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-900 bg-zinc-950 py-8 text-center text-xs text-zinc-600">
          <p>© 2026 SaloonNext. All rights reserved.</p>
        </footer>

        {/* Test */}
      </body>
    </html>
  );
}
