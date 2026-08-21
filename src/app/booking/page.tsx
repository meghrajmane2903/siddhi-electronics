"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { INITIAL_SERVICES, BUSINESS_INFO } from '@/lib/servicesData';
import { 
  CalendarCheck, 
  Phone, 
  Clock, 
  Upload, 
  CheckCircle2, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

function BookingForm() {
  const searchParams = useSearchParams();
  const preselectedAppliance = searchParams.get('appliance') || '';

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    appliance: preselectedAppliance || INITIAL_SERVICES[0].name,
    problem: '',
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM - 12:00 PM)',
    imageUrl: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData(prev => ({ 
      ...prev, 
      preferredDate: tomorrow.toISOString().split('T')[0],
      appliance: preselectedAppliance || prev.appliance
    }));
  }, [preselectedAppliance]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData(prev => ({ ...prev, imageUrl: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.customerName || !formData.phone || !formData.address || !formData.problem) {
      setErrorMessage('Please fill in all required fields (Name, Phone, Address, and Problem description).');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error while submitting booking. Please try calling us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-xl text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Booking Request Received!
          </h2>
          <p className="text-emerald-700 font-semibold text-base sm:text-lg max-w-md mx-auto">
            Thank you! We have received your request and will contact you soon.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-gray-200 text-left space-y-3 text-sm text-gray-700 max-w-md mx-auto">
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500 font-medium">Customer Name:</span>
            <span className="font-bold text-gray-900">{formData.customerName}</span>
          </div>
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500 font-medium">Appliance:</span>
            <span className="font-bold text-gray-900">{formData.appliance}</span>
          </div>
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500 font-medium">Preferred Slot:</span>
            <span className="font-bold text-gray-900">{formData.preferredDate} ({formData.preferredTime.split(' ')[0]})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Phone:</span>
            <span className="font-bold text-gray-900">{formData.phone}</span>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData(prev => ({ ...prev, problem: '' }));
            }}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-colors text-sm"
          >
            <span>Book Another Appliance Repair</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xl">
      {errorMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Your Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rajesh Kumar"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2">
            Select Appliance <span className="text-rose-500">*</span>
          </label>
          <select
            value={formData.appliance}
            onChange={(e) => setFormData({ ...formData, appliance: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm bg-white"
          >
            {INITIAL_SERVICES.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name} Repair
              </option>
            ))}
            <option value="Other Appliance">Other Household Appliance</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2">
            Doorstep Service Address <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={2}
            required
            placeholder="House/Flat No., Building Name, Street Name, Area/Locality"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2">
            Describe Problem <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            placeholder="Please describe what issue your appliance is having (e.g. fridge not cooling, washing machine drum noise, AC gas leak...)"
            value={formData.problem}
            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Preferred Date</span>
            </label>
            <input
              type="date"
              required
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Preferred Time Slot
            </label>
            <select
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm bg-white"
            >
              <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
              <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
              <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-blue-600" />
            <span>Upload Photo of Appliance / Error Display (Optional)</span>
          </label>
          
          <div className="flex items-center gap-4">
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-gray-700 font-semibold text-xs transition-colors border border-gray-200">
              <Upload className="w-4 h-4 text-gray-600" />
              <span>Choose File</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
            {imagePreview && (
              <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-blue-400">
                <img src={imagePreview} alt="Appliance Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-extrabold text-base py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all"
          >
            <CalendarCheck className="w-5 h-5" />
            <span>{isSubmitting ? 'Submitting Request...' : 'Submit Booking Request'}</span>
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1.5 pt-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Zero pre-payment required. Pay only after home repair is completed.</span>
        </p>
      </form>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Hassle-Free Booking
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Book Doorstep Repair Service
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-lg mx-auto">
            Fill out the simple form below. No account or login required. We will call you within 15–30 minutes to confirm.
          </p>
        </div>

        <Suspense fallback={
          <div className="bg-white p-12 rounded-3xl text-center text-gray-500">
            Loading booking form...
          </div>
        }>
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
