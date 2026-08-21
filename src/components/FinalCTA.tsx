"use client";

import React from 'react';
import Link from 'next/link';
import { CalendarCheck, Phone, Wrench } from 'lucide-react';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function FinalCTA() {
  const { settings } = useBusinessSettings();

  return (
    <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
      {/* Subtle background graphics */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl -z-0" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/20 rounded-full blur-2xl -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-white/20">
          <Wrench className="w-4 h-4 text-orange-400" />
          <span>Same-Day Doorstep Service Available</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-3xl mx-auto">
          Need Your Appliance Repaired?
        </h2>

        <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Book online in under 60 seconds or call our business owner directly for fast, reliable, hassle-free doorstep repair.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-xl transition-all duration-200"
          >
            <CalendarCheck className="w-5 h-5" />
            <span>Book Service Now</span>
          </Link>

          <a
            href={`tel:${settings.formattedPhone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-gray-900 font-bold text-base px-8 py-4 rounded-2xl shadow-xl transition-all duration-200"
          >
            <Phone className="w-5 h-5 text-blue-600" />
            <span>Call Now: {settings.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
