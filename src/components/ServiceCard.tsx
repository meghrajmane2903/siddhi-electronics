"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Refrigerator, 
  WashingMachine as WashIcon, 
  Wind, 
  Microwave as MicroIcon, 
  Tv, 
  Droplets, 
  Flame, 
  Utensils, 
  RotateCw,
  Wrench
} from 'lucide-react';
import { ApplianceService } from '@/lib/servicesData';

const ICON_MAP: Record<string, React.ElementType> = {
  Refrigerator: Refrigerator,
  WashingMachine: WashIcon,
  AirConditioner: Wind,
  Microwave: MicroIcon,
  Tv: Tv,
  Droplets: Droplets,
  Flame: Flame,
  Wind: Wind,
  Utensils: Utensils,
  RotateCw: RotateCw
};

interface ServiceCardProps {
  service: ApplianceService;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [imgError, setImgError] = useState(false);
  const IconComponent = ICON_MAP[service.iconName] || Wrench;

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      <div>
        {/* Appliance Header Image / Gradient Fallback */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-800">
          {!imgError ? (
            <img
              src={service.image}
              alt={`${service.name} Repair Service`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 flex items-center justify-center p-6 relative">
              <div className="text-white/10 absolute -right-4 -bottom-4">
                <IconComponent className="w-32 h-32" />
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/20 to-transparent" />
          
          {/* Appliance Icon Badge */}
          <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-blue-600">
            <IconComponent className="w-5 h-5" />
          </div>

          <div className="absolute bottom-3 left-3 right-3 text-white">
            <h3 className="text-xl font-bold tracking-tight">{service.name}</h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
            {service.shortDescription}
          </p>

          {/* Key problem highlights */}
          <div className="pt-2 border-t border-gray-100 space-y-1.5">
            <p className="text-[11px] uppercase font-bold text-gray-400 tracking-wider">Common Fixes</p>
            {service.commonProblems.slice(0, 2).map((prob, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                <span className="truncate">{prob}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 pt-0">
        <Link
          href={`/services/${service.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition-all duration-200"
        >
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
