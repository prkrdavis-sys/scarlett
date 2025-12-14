'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-foreground">
          scarlett
        </Link>
        
        <div className="flex items-center gap-3">
          <Link 
            href="/login" 
            className="btn-secondary text-sm"
          >
            log in
          </Link>
          <Link 
            href="/signup" 
            className="btn-primary text-sm"
          >
            sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}

