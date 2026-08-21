import React from 'react';
import ServiceCard from '@/components/ServiceCard';
import FinalCTA from '@/components/FinalCTA';
import { INITIAL_SERVICES } from '@/lib/servicesData';
import { Wrench } from 'lucide-react';

export const metadata = {
  title: 'All Repair Services | Siddhi Electronics & Appliance Repair',
  description: 'Explore our complete doorstep repair services for Refrigerators, Washing Machines, ACs, Microwaves, LED TVs, Water Purifiers, Geysers, Chimneys, and more.'
};

export default function ServicesPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-100/70 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
            <Wrench className="w-3.5 h-3.5" />
            <span>Complete Repair Catalog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Our Home Appliance Repair Services
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Direct owner repair visits for all household electrical appliances. We carry genuine components and fix issues on the spot.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {INITIAL_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>

      <div className="mt-20">
        <FinalCTA />
      </div>
    </div>
  );
}
