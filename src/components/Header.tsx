'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="bg-archival-brown text-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-archival-gold/20 flex items-center justify-center border border-archival-gold/40 group-hover:border-archival-gold transition-colors">
              <svg className="w-5 h-5 text-archival-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-xl tracking-wide">Ancestor Stories</h1>
              <p className="text-xs text-sepia-300 tracking-widest uppercase">A Family Documentary</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            {!isHome && (
              <Link 
                href="/" 
                className="flex items-center gap-2 text-sepia-300 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Family Tree
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
