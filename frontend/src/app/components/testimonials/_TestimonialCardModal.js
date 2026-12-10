'use client';

import { useState } from 'react';
import { FaStar, FaTimes } from 'react-icons/fa';

export default function TestimonialCardModal({ testimonial }) {
  const { name, date, rating, text, featured } = testimonial;
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const charLimit = 150;
  const isLongText = text.length > charLimit;
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <div 
        className={`bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 border flex flex-col ${
          featured 
            ? 'border-amber-300' 
            : 'border-gray-200'
        }`}
        style={{ height: '320px' }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {getInitials(name)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm truncate">{name}</h3>
            {date && <p className="text-xs text-gray-500">{date}</p>}
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-0.5 mb-3">
          {[...Array(rating)].map((_, index) => (
            <FaStar key={index} className="text-amber-500 w-3.5 h-3.5" />
          ))}
        </div>

        {/* Text Preview */}
        <div className="flex-1 overflow-hidden mb-3">
          <p className="text-gray-700 leading-relaxed text-sm line-clamp-6">
            {text.slice(0, charLimit)}{isLongText && '...'}
          </p>
        </div>

        {/* Read More Button */}
        {isLongText && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-amber-600 hover:text-amber-700 font-medium text-xs self-start transition-colors"
          >
            Read more
          </button>
        )}

        {/* Featured Badge */}
        {featured && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-lg">
                {getInitials(name)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
                {date && <p className="text-sm text-gray-500">{date}</p>}
              </div>
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(rating)].map((_, index) => (
                <FaStar key={index} className="text-amber-500 w-5 h-5" />
              ))}
            </div>

            {/* Full Text */}
            <p className="text-gray-700 leading-relaxed">
              {text}
            </p>

            {/* Featured Badge */}
            {featured && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="inline-block bg-amber-100 text-amber-700 text-sm font-medium px-3 py-1 rounded-full">
                  Featured Review
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
