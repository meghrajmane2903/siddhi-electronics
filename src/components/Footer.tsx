"use client";

import React from 'react';
import Link from 'next/link';
import { Wrench, Phone, Mail, Clock, MapPin, ShieldCheck, MessageSquare } from 'lucide-react';
import { INITIAL_SERVICES } from '@/lib/servicesData';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function Footer() {
  const { settings } = useBusinessSettings();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white">{settings.name}</span>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Your trusted local home appliance repair expert. Single business owner providing fast, reliable, doorstep repair with genuine spare parts.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300 border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              <span>Direct Technician Visit (No Middlemen)</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors">All Services</Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-blue-400 transition-colors">Book a Repair</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">About Our Business</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link>
              </li>
              <li className="pt-2">
                <Link href="/admin/login" className="text-xs text-slate-500 hover:text-slate-400 transition-colors">
                  Business Owner Login (Admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Appliance Services</h3>
            <ul className="space-y-2 text-sm grid grid-cols-1">
              {INITIAL_SERVICES.slice(0, 7).map((srv) => (
                <li key={srv.id}>
                  <Link href={`/services/${srv.slug}`} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{srv.name} Repair</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3 text-sm">
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Contact Us</h3>
            
            <a href={`tel:${settings.formattedPhone}`} className="flex items-center gap-3 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{settings.phone}</span>
            </a>

            <a 
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>WhatsApp Direct Chat</span>
            </a>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{settings.email}</span>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <span>{settings.businessHours}</span>
            </div>

            <div className="flex items-start gap-3 pt-1">
              <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span className="text-xs text-slate-400">
                Serving: {(Array.isArray(settings?.serviceAreas)
                  ? settings.serviceAreas
                  : typeof settings?.serviceAreas === 'string'
                  ? (settings.serviceAreas as string).split(',').map((a: string) => a.trim()).filter(Boolean)
                  : []).slice(0, 5).join(', ')} & nearby locations.
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800/80 text-center md:flex md:justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Single Owner Appliance Repair Service • Direct Doorstep Assistance</p>
        </div>
      </div>
    </footer>
  );
}
