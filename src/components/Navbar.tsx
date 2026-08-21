"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Wrench, Phone, Menu, X, CalendarCheck, ShieldCheck } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { settings } = useBusinessSettings();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">Siddhi</span>
                <span className="font-extrabold text-lg tracking-tight text-blue-600">Electronics</span>
              </div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-orange-500" />
                <span>Direct Doorstep Repair</span>
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/services" 
              className={`text-sm font-semibold transition-colors ${
                pathname.startsWith('/services') ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Services
            </Link>
            <Link 
              href="/about" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/about' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/contact' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href={`tel:${settings.formattedPhone}`} 
              className="flex items-center gap-2.5 text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors py-2 px-3.5 rounded-full hover:bg-slate-50"
            >
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-blue-600">
                <Phone className="w-4 h-4" />
              </div>
              <span>{settings.phone}</span>
            </a>

            <Link 
              href="/booking" 
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Service</span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Link 
              href="/booking" 
              className="bg-blue-600 text-white text-xs font-semibold px-3.5 py-2 rounded-lg"
            >
              Book
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-slate-800 hover:text-blue-600 py-2 border-b border-slate-50"
          >
            Home
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-slate-800 hover:text-blue-600 py-2 border-b border-slate-50"
          >
            Services
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-slate-800 hover:text-blue-600 py-2 border-b border-slate-50"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-slate-800 hover:text-blue-600 py-2 border-b border-slate-50"
          >
            Contact
          </Link>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${settings.formattedPhone}`}
              className="flex items-center justify-center gap-2 w-full text-center font-bold text-slate-800 bg-slate-50 py-2.5 rounded-xl border border-slate-200"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>Call {settings.phone}</span>
            </a>

            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full text-center bg-blue-600 text-white font-bold py-3 rounded-xl shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Service Online</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
