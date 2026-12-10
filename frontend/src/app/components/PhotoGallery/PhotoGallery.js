"use client";

import { useState } from "react";
import Image from "next/image";
import { Fileurl } from "@/utils/constants";

const PhotoGallery = ({ photos, header }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!photos || photos.length === 0) {
    return <div className="text-center text-gray-500">No photos available</div>;
  }

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + photos.length) % photos.length
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length);
  };

  return (
    <>
      {/* Header */}
      {header && (
        <header className="py-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800">{header}</h1>
        </header>
      )}

      {/* Grid Gallery */}
      {/* Grid Gallery */}
      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="cursor-pointer w-full transform transition duration-300 hover:scale-105"
            onClick={() => openModal(index)}
          >
            <div className="relative h-48 w-full">
              <Image
                src={`${Fileurl}${photo.image}`}
                alt={`Photo ${index + 1}`}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-lg shadow-md"
              />
            </div>
            {photo?.name && (
              <div className="text-center font-bold mt-2 text-md text-gray-700">
                {photo.name}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal for enlarged image */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full mx-4 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={`${Fileurl}${photos[currentIndex].image}`}
              alt={`Photo ${currentIndex + 1}`}
              width={photos[currentIndex].width || 800}
              height={photos[currentIndex].height || 600}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white bg-gray-800 rounded-full p-2 hover:bg-gray-700 transition-colors"
            >
              ✕
            </button>
            <button
              onClick={showPrev}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-gray-800 rounded-full p-3 hover:bg-gray-700 transition-colors"
            >
              ‹
            </button>
            <button
              onClick={showNext}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-gray-800 rounded-full p-3 hover:bg-gray-700 transition-colors"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoGallery;
