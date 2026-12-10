'use client';

import { useState } from 'react';
import TestimonialCard from './TestimonialCard';

export default function TestimonialMasonry({ testimonials }) {
  const [filter, setFilter] = useState('all');

  const filteredTestimonials = filter === 'featured' 
    ? testimonials.filter(t => t.featured)
    : testimonials;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filter === 'all'
                ? 'bg-amber-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Reviews
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filter === 'featured'
                ? 'bg-amber-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Featured
          </button>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="break-inside-avoid">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
