'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="bg-white inline-block rounded-xl p-2 mb-4">
              <Image 
                src="/logo.png" 
                alt="VEN Logo" 
                width={120} 
                height={40} 
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Venezuela Earthquake Relief aims to coordinate international humanitarian response and
              direct critical aid to affected communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/updates" className="text-gray-400 hover:text-white transition-colors">
                  Updates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#donate" className="text-gray-400 hover:text-white transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="/certificate" className="text-gray-400 hover:text-white transition-colors">
                  Certificate
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/updates" className="text-gray-400 hover:text-white transition-colors">
                  Impact Report
                </Link>
              </li>
              <li>
                <Link href="/#transparency" className="text-gray-400 hover:text-white transition-colors">
                  Financial Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-red-accent" />
                <a
                  href="mailto:Esequera59@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Esequera59@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={16} className="text-red-accent" />
                <span className="text-gray-400">Venezuela, South America</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 bg-red-accent/10 border border-red-accent/30 text-red-accent hover:bg-red-accent hover:text-white rounded-lg transition-colors text-sm font-semibold"
            >
              Meet the Team
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2025 Venezuela Earthquake Relief. All rights reserved.
          </p>
          <p className="text-sm text-gray-400">
            Built with compassion for the people of Venezuela
          </p>
        </div>
      </div>
    </footer>
  );
}
