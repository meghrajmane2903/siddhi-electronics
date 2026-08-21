"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, Phone, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);
  const { settings } = useBusinessSettings();

  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-16 lg:pt-12 lg:pb-24">
      {/* Background ambient gradient glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 via-slate-50/30 to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 z-10">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span>Direct Business Owner Service • No Subcontractors</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-slate-900 tracking-tight leading-[1.15]">
              Professional Home <br className="hidden sm:inline" />
              Appliance Repair at <br className="hidden sm:inline" />
              Your <span className="relative inline-block text-blue-600">
                Doorstep
                <span className="absolute bottom-1 left-0 w-full h-3 bg-blue-100 -z-10 rounded-sm"></span>
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
              We provide reliable repair services for refrigerators, washing machines, ACs, microwaves, TVs, water purifiers, and more.
            </p>

            {/* 3 Feature Points */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>100% Genuine Parts</span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Same-Day Response</span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Transparent Charges</span>
              </div>
            </div>

            {/* CTAs Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-blue-500/20 transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Service</span>
              </Link>

              <a
                href={`tel:${settings.formattedPhone}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50/50 text-blue-600 font-semibold text-sm px-6 py-3.5 rounded-xl border border-blue-200 transition-all"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Call Now: {settings.phone}</span>
              </a>
            </div>

            {/* Rating / Proof Strip */}
            <div className="pt-2 flex items-center gap-4">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Customer avatar"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                  alt="Customer avatar"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                  alt="Customer avatar"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                  alt="Customer avatar"
                />
              </div>

              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="font-bold text-slate-900 text-sm ml-1">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Trusted by 1,200+ Local Homeowners
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Real High-Res Technician Repair Photo with Subtle Gradient Fade */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden shadow-xs">
              <img
                src={heroImgError ? "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80" : "/images/hero-technician.jpg"}
                alt="Professional Home Appliance Repair Technician at Work"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover object-center"
              />
              
              {/* Subtle Soft Gradient Fade Overlays blending into white hero background */}
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent w-1/3" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/40" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
