'use client';

import { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

export default function TestimonialCarousel({ testimonials, showViewAll = true, }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <section className="">
      <div className="">
        {/* Header - Navy Blue like Royal theme */}
        <div className="">
          {/* <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-4">
            Testimonials
          </h2> */}
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Yellow theme */}
          {/* <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-[#fbbf24] hover:bg-[#f59e0b] text-white w-12 h-12 rounded flex items-center justify-center transition-all shadow-lg z-10"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="w-5 h-5" />
          </button> */}

          {/* <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-[#fbbf24] hover:bg-[#f59e0b] text-white w-12 h-12 rounded flex items-center justify-center transition-all shadow-lg z-10"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="w-5 h-5" />
          </button> */}

          {/* Testimonial Card */}
          <div className=" rounded-xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto ">
            {/* Quote Icon */}
            {/* <div className="mb-6">
              <FaQuoteLeft className="text-gray-300 w-10 h-10" />
            </div> */}

            {/* Testimonial Text */}
            <div className="mb-8">
              {/* <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                {current.text}
              </p> */}
            </div>

         
          </div>

        
        </div>

        {/* READ MORE Button - Royal Theme Style */}
        {/* VIEW ALL Button */}
        {showViewAll && (
          <div className="text-center mt-10">
            {/* <Link 
              href="/testimonial"
              className="inline-block bg-[#fbbf24] hover:bg-[#f59e0b] text-white font-semibold text-sm md:text-base px-8 py-3 rounded transition-all shadow-md hover:shadow-lg uppercase tracking-wide"
            >
              VIEW ALL
            </Link> */}
          </div>
        )}
      </div>
    </section>
  );
}
