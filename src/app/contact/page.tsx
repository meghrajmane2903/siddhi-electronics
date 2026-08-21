"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  Clock, 
  MapPin, 
  CalendarCheck, 
  ShieldCheck 
} from 'lucide-react';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function ContactPage() {
  const { settings } = useBusinessSettings();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Contact {settings.name}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Direct communication with the business owner. Have a question or need emergency doorstep repair? Call or WhatsApp us now.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Phone */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Direct Owner Phone</span>
              <h2 className="text-2xl font-black text-gray-900 mt-0.5">{settings.phone}</h2>
              <p className="text-xs text-gray-500 mt-1">Available for quick phone callbacks & booking confirmations.</p>
            </div>
            <a
              href={`tel:${settings.formattedPhone}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-2xl transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <MessageSquare className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Instant WhatsApp Chat</span>
              <h2 className="text-2xl font-black text-gray-900 mt-0.5">WhatsApp Assistance</h2>
              <p className="text-xs text-gray-500 mt-1">Send us your location, appliance photos, or symptom voice notes.</p>
            </div>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open WhatsApp Chat</span>
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Official Email</span>
              <h2 className="text-xl font-bold text-gray-900 mt-0.5">{settings.email}</h2>
              <p className="text-xs text-gray-500 mt-1">For corporate inquiries, feedback, or invoice receipts.</p>
            </div>
            <a
              href={`mailto:${settings.email}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-2xl transition-all text-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </a>
          </div>

          {/* Card 4: Business Hours */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Working Operating Hours</span>
              <h2 className="text-xl font-bold text-gray-900 mt-0.5">{settings.businessHours}</h2>
              <p className="text-xs text-gray-500 mt-1">Open 7 days a week including public holidays.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-700 bg-orange-50 px-3 py-2 rounded-xl border border-orange-100">
              <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Same-Day Emergency Doorstep Repair Available</span>
            </div>
          </div>

        </div>

        {/* Service Areas Card */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">Coverage & Service Areas</h3>
              <p className="text-xs text-gray-500">Doorstep repairs available across all major neighborhoods</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(Array.isArray(settings?.serviceAreas)
              ? settings.serviceAreas
              : typeof settings?.serviceAreas === 'string'
              ? (settings.serviceAreas as string).split(',').map((a: string) => a.trim()).filter(Boolean)
              : []).map((area, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-gray-200/80 text-xs font-semibold text-gray-800 text-center">
                {area}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Booking CTA */}
        <div className="text-center pt-4">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg"
          >
            <CalendarCheck className="w-5 h-5" />
            <span>Book Service Online</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
