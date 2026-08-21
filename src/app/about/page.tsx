import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Wrench, 
  Home, 
  MessageSquareCheck, 
  HeartHandshake, 
  CalendarCheck,
  Phone,
  CheckCircle2
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/servicesData';
import FinalCTA from '@/components/FinalCTA';

export const metadata = {
  title: 'About Us | Siddhi Electronics & Appliance Repair',
  description: 'Learn about our local single-owner home appliance repair business. Dedicated to reliable doorstep repairs, honest communication, and genuine spare parts.'
};

export default function AboutPage() {
  const highlights = [
    {
      title: "12+ Years Hands-On Experience",
      desc: "Deep technical expertise in electrical diagnostics, compressor systems, motor rewinding, and micro-controller PCB boards.",
      icon: Wrench,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "100% Doorstep Repairs",
      desc: "We bring professional testing gear and original components straight to your residence. No heavy lifting or transporting needed.",
      icon: Home,
      color: "bg-orange-50 text-orange-600"
    },
    {
      title: "Honest & Transparent Pricing",
      desc: "No hidden service fees or inflated charges. Complete breakdown of problem and required parts before any repair begins.",
      icon: MessageSquareCheck,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Single Owner Accountability",
      desc: "You deal directly with the business owner from first phone call to final testing. Personal responsibility on every single job.",
      icon: HeartHandshake,
      color: "bg-rose-50 text-rose-600"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Header */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-100/70 px-3.5 py-1 rounded-full">
              Our Story & Commitment
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
              About Siddhi Electronics & Repair
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              We are an independent, single-owner home appliance repair business dedicated to serving local homeowners with integrity, speed, and technical excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                Independent Local Business
              </span>
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                Built on Trust, Craftsmanship, and Personal Accountability
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                Unlike giant marketplace aggregator apps that assign random third-party vendors or entry-level technicians to your home, <strong>Siddhi Electronics</strong> is operated directly by an experienced local repair master.
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                When your refrigerator stops cooling, your washing machine breaks mid-wash, or your AC blows warm air, you don't need automated customer care bots. You need a trusted professional who shows up promptly, identifies the root cause accurately, and restores your appliance to 100% health.
              </p>

              <div className="pt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">Only 100% genuine factory spare parts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">Same-day inspection & emergency repairs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">Post-service repair warranty assured</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80"
                  alt="Siddhi Electronics Repair Specialist"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <p className="font-bold text-lg">Direct Owner Doorstep Repair</p>
                  <p className="text-xs text-gray-300">Serving local homes with pride and dedication</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-16 bg-slate-50 border-t border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Principles</h2>
            <p className="text-gray-600 text-sm mt-2">What sets our single-owner service apart from marketplace platforms</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all space-y-4">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />

    </div>
  );
}
