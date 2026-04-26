import type { Metadata } from 'next';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'SleepShift — Jet Lag Planner',
  description: 'Science-based jet lag management using Phase Response Curve methodology',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900 min-h-screen flex flex-col">
        <AuthProvider>
          <header className="border-b border-gray-100 bg-white sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🌙</span>
                <span className="text-xl font-bold text-teal-700">SleepShift</span>
              </Link>
              <nav className="flex items-center gap-4 text-sm">
                <Link href="/trips" className="text-gray-600 hover:text-teal-700 transition-colors">
                  My Trips
                </Link>
                <Link
                  href="/login"
                  className="bg-teal-600 text-white px-4 py-1.5 rounded-full hover:bg-teal-700 transition-colors"
                >
                  Sign In
                </Link>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-gray-100 bg-gray-50 py-6 mt-12">
            <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
              <p className="font-medium text-gray-700 mb-1">⚠️ Medical Disclaimer</p>
              <p>
                SleepShift provides general circadian rhythm guidance based on published PRC research.
                It is not a substitute for medical advice. Consult a healthcare professional for
                individual sleep disorders or medical conditions.
              </p>
              <p className="mt-2">© {new Date().getFullYear()} SleepShift</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
