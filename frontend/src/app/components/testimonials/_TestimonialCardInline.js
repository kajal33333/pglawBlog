'use client';

import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

export default function TestimonialCardInline({ testimonial }) {
  const { name, date, rating, text, featured } = testimonial;
  const [isExpanded, setIsExpanded] = useState(false);
  
  const charLimit = 180;
  const isLongText = text.length > charLimit;
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayText = isExpanded ? text : text.slice(0, charLimit);

  return (
    <div 
      className={`bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 border ${
        featured 
          ? 'border-amber-300' 
          : 'border-gray-200'
      } ${isExpanded ? '' : 'h-[320px]'} flex flex-col`}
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

      {/* Text */}
      <div className={isExpanded ? 'mb-3' : 'flex-1 mb-3 overflow-hidden'}>
        <p className="text-gray-700 leading-relaxed text-sm">
          {displayText}
          {!isExpanded && isLongText && '...'}
        </p>
      </div>

      {/* Read More Button */}
      {isLongText && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-amber-600 hover:text-amber-700 font-semibold text-xs self-start transition-colors"
        >
          {isExpanded ? '← Read less' : 'Read more →'}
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
  );
}
