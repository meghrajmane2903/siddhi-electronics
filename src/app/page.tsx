import React from 'react';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import HowItWorks from '@/components/HowItWorks';
import WhyChooseUs from '@/components/WhyChooseUs';
import BrandsWeRepair from '@/components/BrandsWeRepair';
import ReviewsSection from '@/components/ReviewsSection';
import FAQAccordion from '@/components/FAQAccordion';
import FinalCTA from '@/components/FinalCTA';
import { INITIAL_SERVICES } from '@/lib/servicesData';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-0">
      
      {/* Hero Section */}
      <Hero />

      {/* Services Grid Section */}
      <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Our Appliance Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Doorstep Repair Categories
              </h2>
              <p className="text-gray-600 text-base max-w-xl">
                We service all major household electrical appliances using original spare parts and honest diagnostic inspection.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-5 py-2.5 rounded-xl transition-all self-start md:self-auto"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 10 Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {INITIAL_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

        </div>
      </section>

      {/* How It Works (3 Steps) */}
      <HowItWorks />

      {/* Why Choose Us (6 Trust Cards) */}
      <WhyChooseUs />

      {/* Brands We Repair (10 Brand Cards) */}
      <BrandsWeRepair />

      {/* Customer Reviews */}
      <ReviewsSection />

      {/* FAQ Accordion */}
      <FAQAccordion />

      {/* Final CTA Banner */}
      <FinalCTA />

    </div>
  );
}
