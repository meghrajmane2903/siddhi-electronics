import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ServiceCallButton from '@/components/ServiceCallButton';
import { INITIAL_SERVICES, BRANDS_LIST, FAQ_ITEMS } from '@/lib/servicesData';
import { 
  CalendarCheck, 
  Phone, 
  CheckCircle2, 
  ShieldCheck, 
  Wrench, 
  HelpCircle,
  ArrowLeft
} from 'lucide-react';
import FinalCTA from '@/components/FinalCTA';

interface ServiceDetailProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return INITIAL_SERVICES.map((s) => ({
    slug: s.slug,
  }));
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const service = INITIAL_SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      
      {/* Back button bar */}
      <div className="bg-slate-50 border-b border-gray-200/60 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-blue-600">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Appliance Services</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-bold">
                <Wrench className="w-3.5 h-3.5" />
                <span>Doorstep Repair Specialist</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                {service.name} Repair Service
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed font-normal">
                {service.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href={`/booking?appliance=${encodeURIComponent(service.name)}`}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-4 rounded-2xl shadow-lg shadow-blue-500/20 transition-all"
                >
                  <CalendarCheck className="w-5 h-5" />
                  <span>Book {service.name} Repair</span>
                </Link>

                <ServiceCallButton />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src={service.image}
                  alt={`${service.name} Repair`}
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Overview & Common Problems Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Overview & Features */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  We diagnose and resolve all technical, electrical, and mechanical breakdowns for {service.name.toLowerCase()} units. Our single-owner service means you get an experienced technician visiting your doorstep directly without any middleman commission.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">What We Include in Service</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-gray-200/60">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="text-sm font-semibold text-gray-800">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Common Problems Checklist */}
            <div className="lg:col-span-5 bg-slate-50 p-8 rounded-3xl border border-gray-200 space-y-6">
              <div>
                <span className="text-xs uppercase font-extrabold text-orange-600 tracking-wider">Troubleshooting</span>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">Common Problems We Fix</h3>
              </div>

              <div className="space-y-3">
                {service.commonProblems.map((prob, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200/80 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                    <span className="text-sm text-gray-800 font-medium">{prob}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/booking?appliance=${encodeURIComponent(service.name)}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors text-sm"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Fix My {service.name} Now</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Brands We Repair for this appliance */}
      <section className="py-12 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
            Supported Brands for {service.name} Repair
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {BRANDS_LIST.map((brand, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-xs text-sm font-bold text-gray-800"
              >
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Frequently Asked Questions ({service.name})
          </h2>

          <div className="space-y-4">
            {FAQ_ITEMS.slice(0, 4).map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-gray-200/70 space-y-2">
                <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{item.question}</span>
                </h3>
                <p className="text-sm text-gray-600 pl-6 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />

    </div>
  );
}
