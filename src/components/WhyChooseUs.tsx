import React from 'react';
import { ShieldCheck, Home, Cpu, MessageSquareCheck, HeartHandshake, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Experienced Service",
      description: "Over 12+ years of hands-on expertise repairing all major electrical appliances and circuit boards.",
      icon: ShieldCheck,
      color: "text-blue-600 bg-blue-50"
    },
    {
      title: "Doorstep Repair",
      description: "We carry specialized testing equipment and repair your appliance right in your home—no transporting needed.",
      icon: Home,
      color: "text-orange-600 bg-orange-50"
    },
    {
      title: "Genuine Spare Parts",
      description: "We install only 100% factory-approved original spare parts with official component replacement warranty.",
      icon: Cpu,
      color: "text-purple-600 bg-purple-50"
    },
    {
      title: "Transparent Communication",
      description: "Direct owner interaction. Honest assessment with complete explanation of fault before any repair starts.",
      icon: MessageSquareCheck,
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Customer Satisfaction",
      description: "Dedicated to top-quality workmanship, neat & clean work environment, and lasting customer relationships.",
      icon: HeartHandshake,
      color: "text-rose-600 bg-rose-50"
    },
    {
      title: "Quick Response",
      description: "Instant phone callback within 15 mins and same-day priority service for critical appliance breakdowns.",
      icon: Zap,
      color: "text-amber-600 bg-amber-50"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
            Why Local Customers Trust Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Why Choose Siddhi Electronics
          </h2>
          <p className="text-gray-600 text-base">
            Dedicated single-owner service focused on quality, reliability, and honest customer satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl border border-gray-200/80 bg-white hover:border-blue-200 shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2.5">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
