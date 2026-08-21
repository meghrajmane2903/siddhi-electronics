import React from 'react';
import { BRANDS_LIST } from '@/lib/servicesData';
import { ShieldAlert } from 'lucide-react';

export default function BrandsWeRepair() {
  return (
    <section className="py-16 bg-slate-50 border-t border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Brand Compatibility
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Brands We Repair
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            We use original manufacturer components and authentic diagnostic procedures for all leading appliance brands.
          </p>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRANDS_LIST.map((brand, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-center group"
            >
              <span className="block font-black text-2xl text-gray-800 group-hover:text-blue-600 transition-colors">
                {brand.name}
              </span>
              <span className="text-[11px] text-gray-500 font-medium block mt-1">
                {brand.category}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-500 mt-8 flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-orange-500" />
          <span>Need repair for another brand? We service non-listed brands as well! Call us to confirm.</span>
        </p>

      </div>
    </section>
  );
}
