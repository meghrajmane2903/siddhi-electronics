import React from 'react';
import { CalendarCheck, PhoneCall, CheckCircle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Book a Service",
      description: "Select your appliance, tell us the issue, and pick a convenient date & time slot online or over phone.",
      icon: CalendarCheck,
      color: "bg-blue-600",
      accentBg: "bg-blue-50 text-blue-600"
    },
    {
      number: "02",
      title: "We Contact You",
      description: "Our business owner calls you back within 15–30 minutes to confirm your location and inspect details.",
      icon: PhoneCall,
      color: "bg-orange-500",
      accentBg: "bg-orange-50 text-orange-600"
    },
    {
      number: "03",
      title: "Home Repair Completed",
      description: "We visit your doorstep with original spare parts, fix the appliance on the spot, and hand over your warranty card.",
      icon: CheckCircle,
      color: "bg-emerald-600",
      accentBg: "bg-emerald-50 text-emerald-600"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-y border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            How Doorstep Repair Works
          </h2>
          <p className="text-gray-600 text-base">
            No complicated procedures. Direct owner-operated repair service from booking to completion.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                
                {/* Step Header */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className={`w-14 h-14 rounded-2xl ${step.accentBg} flex items-center justify-center`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-black text-gray-200 tracking-wider">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow connector indicator */}
                {idx < 2 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
