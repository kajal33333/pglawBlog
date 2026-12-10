import { FaTimes } from "react-icons/fa";
import ImageComponent from "../ImageComponent";
import { Fileurl } from "@/utils/constants";

export const PhotoGallery = ({
    galleryImages,
    errors,
    handleGalleryChange,
    handleGalleryRemove,
    existingGallery,
    handleExistingGalleryRemove,
  }) => {
    return (
      <div className="space-y-6">
        {/* File Upload Section */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Upload Gallery Images (944x518 px)
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleGalleryChange}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2"
          />
          {errors.galleryImages && (
            <p className="mt-1 text-xs text-red-600">{errors.galleryImages}</p>
          )}
        </div>
        {/* New Gallery Images Preview */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <ImageComponent
                src={image.preview}
                alt="Gallery Preview"
                className="w-full h-48 object-cover"
              />
              <button
                type="button"
                onClick={() => handleGalleryRemove(image.id)}
                className="absolute top-0 right-0 m-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-red-600 rounded-full p-1"
                title="Remove Image"
              >
                <FaTimes className="text-white" size={16} />
              </button>
            </div>
          ))}
        </div>
        {/* Existing Gallery Images */}
        {existingGallery.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Existing Gallery Images
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
              {existingGallery.map((img) => (
                <div
                  key={img.id}
                  className="relative overflow-hidden rounded-lg shadow-lg group"
                >
                  <ImageComponent
                    src={Fileurl + img.image}
                    alt="Existing Gallery Image"
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleExistingGalleryRemove(img.id)}
                    className="absolute top-0 right-0 m-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-red-600 rounded-full p-1"
                    title="Remove Image"
                  >
                    <FaTimes className="text-white" size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };
  
  
  