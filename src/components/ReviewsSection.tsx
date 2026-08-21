"use client";

import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle2, 
  Quote, 
  ThumbsUp, 
  MessageSquarePlus, 
  ShieldCheck, 
  X, 
  Send 
} from 'lucide-react';
import { REVIEWS_LIST } from '@/lib/servicesData';

export default function ReviewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  // New review form state
  const [newReview, setNewReview] = useState({
    name: '',
    appliance: 'Refrigerator Repair',
    rating: 5,
    comment: ''
  });

  const categories = [
    { id: 'ALL', label: 'All Reviews' },
    { id: 'Refrigerator', label: 'Refrigerator' },
    { id: 'Washing Machine', label: 'Washing Machine' },
    { id: 'Air Conditioner', label: 'Air Conditioner' },
    { id: 'Water Purifier', label: 'Water Purifier' },
    { id: 'LED TV', label: 'LED TV & Microwave' }
  ];

  const filteredReviews = REVIEWS_LIST.filter((rev) => {
    if (selectedCategory === 'ALL') return true;
    return rev.applianceName.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setModalOpen(false);
      setNewReview({ name: '', appliance: 'Refrigerator Repair', rating: 5, comment: '' });
    }, 2500);
  };

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Background ambient pattern */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-gradient-to-b from-blue-50/40 via-transparent to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header & Rating Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-extrabold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Verified Local Doorstep Reviews</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Trusted by 1,200+ Local <br className="hidden sm:inline" />
              Homeowners in Your Neighborhood
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              See what real customers say about our fast response, honest pricing, and single-owner repair expertise.
            </p>
          </div>

          {/* Rating Score Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-amber-400">4.9 / 5</div>
                  <p className="text-xs text-slate-400 font-semibold mt-1">Based on 1,240+ Customer Ratings</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-block mt-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-800">
                    98% Satisfaction
                  </span>
                </div>
              </div>

              {/* Progress Rating Bars */}
              <div className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="w-12 font-bold">5 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full w-[96%]" />
                  </div>
                  <span className="w-8 text-right font-mono">96%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 font-bold">4 Stars</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-amber-400/80 rounded-full w-[4%]" />
                  </div>
                  <span className="w-8 text-right font-mono">4%</span>
                </div>
              </div>

              <button
                onClick={() => setModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3 px-4 rounded-2xl shadow-md transition-all"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Write a Customer Review</span>
              </button>
            </div>
          </div>

        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="relative p-7 rounded-3xl bg-slate-50/90 border border-gray-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group hover:border-blue-200"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-200 group-hover:text-blue-100 transition-colors" />

              <div className="space-y-3">
                {/* Rating Stars & Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                    {rev.applianceName}
                  </span>
                </div>

                {/* Testimonial Quote */}
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-normal italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-gray-200/70 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center text-xs shadow-sm">
                    {rev.customerName.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-gray-900 text-sm">{rev.customerName}</span>
                      {rev.verified && (
                        <span title="Verified Customer">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        </span>
                      )}
                    </div>
                    {rev.location && (
                      <p className="text-[11px] text-gray-500 font-medium">{rev.location} Homeowner</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                  <ThumbsUp className="w-3 h-3 text-emerald-600" />
                  <span>Recommends</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 border border-gray-200 shadow-2xl relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">Customer Review</span>
              <h3 className="text-2xl font-black text-gray-900 mt-2">Share Your Experience</h3>
              <p className="text-xs text-gray-500">How was your doorstep appliance repair service?</p>
            </div>

            {submittedMessage ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-gray-900 text-lg">Thank You for Your Feedback!</h4>
                <p className="text-xs text-emerald-700">Your review has been submitted successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none font-semibold text-gray-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Appliance Repaired</label>
                  <select
                    value={newReview.appliance}
                    onChange={(e) => setNewReview({ ...newReview, appliance: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none font-semibold text-gray-900 bg-white"
                  >
                    <option value="Refrigerator Repair">Refrigerator Repair</option>
                    <option value="Washing Machine Repair">Washing Machine Repair</option>
                    <option value="Air Conditioner Repair">Air Conditioner Repair</option>
                    <option value="Water Purifier Repair">Water Purifier Repair</option>
                    <option value="LED TV Repair">LED TV Repair</option>
                    <option value="Microwave Oven Repair">Microwave Oven Repair</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Your Review</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe the speed, quality, and behavior of the technician during doorstep repair..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none font-medium text-gray-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 rounded-xl shadow-md text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Review</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
}
