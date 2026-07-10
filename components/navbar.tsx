'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import MobileMenu from './mobile-menu';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Image 
                src="/logo.png" 
                alt="VEN Logo" 
                width={120} 
                height={40} 
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="text-black hover:text-gray-600 transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/updates"
                className="text-black hover:text-gray-600 transition-colors font-medium"
              >
                Updates
              </Link>
              <Link
                href="/contact"
                className="text-black hover:text-gray-600 transition-colors font-medium"
              >
                Contact
              </Link>
              <Link
                href="/certificate"
                className="text-black hover:text-gray-600 transition-colors font-medium"
              >
                Certificate
              </Link>
              <Link
                href="#donate"
                className="px-6 py-2 bg-red-accent text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              >
                Donate
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} className="text-black" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Spacer for fixed navbar */}
      <div className="h-16 md:h-20" />
    </>
  );
}
