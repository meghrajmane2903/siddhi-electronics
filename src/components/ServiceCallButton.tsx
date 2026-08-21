"use client";

import React from 'react';
import { Phone } from 'lucide-react';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function ServiceCallButton() {
  const { settings } = useBusinessSettings();

  return (
    <a
      href={`tel:${settings.formattedPhone}`}
      className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-7 py-4 rounded-2xl shadow-md transition-all"
    >
      <Phone className="w-5 h-5 text-orange-400" />
      <span>Call {settings.phone}</span>
    </a>
  );
}
