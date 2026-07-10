'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full bg-white z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center h-16 px-4 border-b border-gray-200">
            <span className="font-bold text-black">Menu</span>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={24} className="text-black" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
            <Link
              href="/"
              onClick={onClose}
              className="block text-lg font-medium text-black hover:text-gray-600 transition-colors py-3"
            >
              Home
            </Link>
            <Link
              href="/updates"
              onClick={onClose}
              className="block text-lg font-medium text-black hover:text-gray-600 transition-colors py-3"
            >
              Updates
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="block text-lg font-medium text-black hover:text-gray-600 transition-colors py-3"
            >
              Contact
            </Link>
            <Link
              href="/certificate"
              onClick={onClose}
              className="block text-lg font-medium text-black hover:text-gray-600 transition-colors py-3"
            >
              Certificate
            </Link>
          </div>

          {/* CTA Button */}
          <div className="p-4 border-t border-gray-200">
            <Link
              href="#donate"
              onClick={onClose}
              className="block w-full px-6 py-3 bg-red-accent text-white text-lg font-medium rounded-lg hover:bg-red-600 transition-colors text-center"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
