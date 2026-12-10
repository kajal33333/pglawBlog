'use client';

import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import Image from 'next/image';

export default function TestimonialCard({ testimonial }) {
  const { name, date, rating, text, featured, profileImage, images = [] } = testimonial;
  const [isExpanded, setIsExpanded] = useState(false);
  const [imagePreviewOpen, setImagePreviewOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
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

  const openImagePreview = (index) => {
    setCurrentImageIndex(index);
    setImagePreviewOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      {/* Card */}
      <div 
        className={`bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 border ${
          featured 
            ? 'border-amber-300' 
            : 'border-gray-200'
        }`}
      >
        {/* Quote Icon */}
        <div className="mb-4">
          <FaQuoteLeft className="text-gray-300 w-8 h-8" />
        </div>

        {/* Testimonial Text */}
        <div className="mb-4">
          <p className="text-gray-700 leading-relaxed text-sm">
            {isExpanded ? text : (isLongText ? text.slice(0, charLimit) + '...' : text)}
          </p>
        </div>

        {/* Read More/Less Button */}
        {isLongText && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-amber-600 hover:text-amber-700 font-semibold text-xs mb-4 transition-colors"
          >
            {isExpanded ? '← Read less' : 'Read more →'}
          </button>
        )}

        {/* Images Preview */}
        {images.length > 0 && (
          <div className="flex gap-1.5 mb-6 overflow-x-auto">
            {images.slice(0, 3).map((img, index) => (
              <div 
                key={index}
                onClick={() => openImagePreview(index)}
                className="w-16 h-16 rounded border border-gray-200 overflow-hidden flex-shrink-0 cursor-pointer hover:border-amber-400 transition-all"
              >
                <Image 
                  src={img} 
                  alt={`${name} photo ${index + 1}`}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover hover:scale-110 transition-transform"
                />
              </div>
            ))}
            {images.length > 3 && (
              <div 
                onClick={() => openImagePreview(3)}
                className="w-16 h-16 rounded border border-amber-400 bg-amber-50 flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-amber-100 transition-colors"
              >
                <span className="text-amber-700 font-semibold text-xs">+{images.length - 3}</span>
              </div>
            )}
          </div>
        )}

        {/* Profile Section at Bottom */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          {profileImage ? (
            <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
              <Image 
                src={profileImage} 
                alt={name}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-base flex-shrink-0">
              {getInitials(name)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm leading-tight">{name}</h3>
            {date && <p className="text-sm text-gray-600 leading-tight mt-0.5">{date}</p>}
          </div>
        </div>

        {/* Featured Badge */}
        {featured && (
          <div className="mt-3">
            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Image Preview Modal */}
      {imagePreviewOpen && images.length > 0 && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-[60] flex items-center justify-center p-4"
          onClick={() => setImagePreviewOpen(false)}
        >
          <button
            onClick={() => setImagePreviewOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <FaTimes className="w-6 h-6" />
          </button>

          {/* Image Navigation */}
          <div className="relative max-w-4xl w-full h-full flex items-center justify-center">
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all z-10"
                >
                  <FaChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all z-10"
                >
                  <FaChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div className="relative max-h-[80vh] max-w-full" onClick={(e) => e.stopPropagation()}>
              <Image 
                src={images[currentImageIndex]} 
                alt={`${name} photo ${currentImageIndex + 1}`}
                width={1200}
                height={800}
                className="max-h-[80vh] w-[240] object-contain rounded-lg"
              />
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
