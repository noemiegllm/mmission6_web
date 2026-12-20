import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'PhotoStore — Cameras & Photo Contest',
  description: 'Digital cameras, editorial picks and photo contest.',
};

export default function RootLayout({children, }: { children: React.ReactNode;}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/camera.png"
                alt="PhotoStore logo"
                className="size-8 object-contain"
              />
              <span className="text-xl font-bold">PhotoStore</span>
            </Link>

            <div className="flex items-center gap-5 text-sm font-medium">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/shop" className="hover:underline">
                Shop
              </Link>
              <Link href="/contest" className="hover:underline">
                Contest
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/shop"
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium dark:border-zinc-700"
              >
                Catalog
              </Link>
              <ThemeToggle />
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-zinc-200 bg-white py-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-600 dark:text-zinc-400 md:flex-row">
            <p className="font-bold text-zinc-900 dark:text-zinc-100">
              PhotoStore
            </p>
            <p>123 Camera Street, 75000 Paris</p>
            <p>Phone: +33 1 23 45 67 89</p>
          </div>
        </footer>
      </body>
    </html>
  );
}