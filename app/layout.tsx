import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Shipyard - Developer Tool',
  description: 'Shipyard developer tool product by Bench',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="border-b border-[#e4e4dc]">
          <div className="container flex items-center justify-between py-6">
            <h1 className="text-3xl font-heading font-semibold tracking-tight">
              Shipyard
            </h1>
            <div className="space-x-8 text-lg font-medium">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/pricing" className="hover:underline">
                Pricing
              </Link>
              <Link href="/docs" className="hover:underline">
                Docs
              </Link>
            </div>
          </div>
        </nav>
        <main className="container py-16">
          {children}
        </main>
        <footer className="border-t border-[#e4e4dc] text-center py-10 text-sm text-gray-600">
          &copy; 2026 Bench. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
