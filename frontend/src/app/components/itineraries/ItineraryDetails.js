import { FaCalendarDay, FaPlus } from "react-icons/fa";
import ImageComponent from "../ImageComponent";
import dynamic from "next/dynamic";
import { ItineraryDay } from "./ItineraryDay";
import { useLoadScript } from "@react-google-maps/api";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
const LIBRARIES=["places"]

export const ItineraryDetails = ({
  formData,
  errors,
  handleInputChange,
  handleDescriptionChange,
  bannerPreview,
  handleBannerChange,
  handleBannerRemove,
  cardPreview,
  handleCardChange,
  handleCardRemove,
  addDay,
  removeDay,
  handleDayChange,
}) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyB8Y0OCEO9HOW_SfT67tRKEHB9LW8APe5w", // Replace with your API key
    libraries:LIBRARIES , // Required for Autocomplete
  });

  if (loadError) return <div>Error loading Google Maps</div>;
  if (!isLoaded) return <div>Loading Google Maps...</div>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
      {/* Existing fields (Name, Slug, Description, etc.) remain unchanged */}
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Name*
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter name"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Slug*
        </label>
        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleInputChange}
          placeholder="Enter Slug (Only lowercase letters, numbers and hyphens allowed)"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        />
        {errors.slug && (
          <p className="text-red-500 text-xs mt-1">{errors.slug}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Description*
        </label>
        <div data-color-mode="light">
        <MDEditor
          value={formData.description}
          onChange={handleDescriptionChange("description")}
          height={200}
          textareaProps={{
            placeholder: "Enter description here...",
          }}
        />
        </div>
        {errors.description && (
          <p className="text-red-500 text-xs mt-1">{errors.description}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Card Description
        </label>
        <div data-color-mode="light">
        <MDEditor
          value={formData.card_description}
          onChange={handleDescriptionChange("card_description")}
          height={150}
          textareaProps={{
            placeholder: "Enter card description here...",
          }}
        />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Trip Highlight
        </label>
        <div data-color-mode="light">
        <MDEditor
          value={formData.trip_highlight}
          onChange={handleDescriptionChange("trip_highlight")}
          height={150}
          textareaProps={{
            placeholder: "Enter Trip Highlights...",
          }}
        />
        </div>
      </div>
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Difficulty Level
        </label>
        <select
          name="difficulty_level"
          value={formData.difficulty_level}
          onChange={handleInputChange}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        >
          <option value="">Select</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Meta Title
        </label>
        <input
          type="text"
          name="meta_title"
          value={formData.meta_title}
          onChange={handleInputChange}
          placeholder="Enter meta title"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Meta Description
        </label>
        <textarea
          name="meta_description"
          value={formData.meta_description}
          onChange={handleInputChange}
          placeholder="Enter meta description"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Meta Keywords
        </label>
        <input
          type="text"
          name="meta_keyword"
          value={formData.meta_keyword}
          onChange={handleInputChange}
          placeholder="Enter meta keyword"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Banner Image (1920x1080 px)
        </label>
        <div className="relative flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-6">
          {bannerPreview ? (
            <>
              <ImageComponent
                src={bannerPreview}
                alt="Banner Preview"
                width={400}
                height={200}
              />
              <button
                type="button"
                onClick={handleBannerRemove}
                className="absolute top-2 right-2 bg-red-600 text-white text-xs rounded-full px-2 py-1"
              >
                Remove
              </button>
            </>
          ) : (
            <label className="cursor-pointer text-gray-500 hover:text-blue-500">
              Click to upload Banner Image
              <span className="block text-xs text-gray-400 mt-1">
                1920x1080 px recommended
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleBannerChange}
                className="hidden"
              />
            </label>
          )}
        </div>
        {errors.bannerImage && (
          <p className="text-red-500 text-xs mt-1">{errors.bannerImage}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Card Image (496x596 px)
        </label>
        <div className="relative flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-6">
          {cardPreview ? (
            <>
              <ImageComponent
                src={cardPreview}
                alt="Card Preview"
                width={400}
                height={200}
              />
              <button
                type="button"
                onClick={handleCardRemove}
                className="absolute top-2 right-2 bg-red-600 text-white text-xs rounded-full px-2 py-1"
              >
                Remove
              </button>
            </>
          ) : (
            <label className="cursor-pointer text-gray-500 hover:text-blue-500">
              Click to upload Card Image
              <span className="block text-xs text-gray-400 mt-1">
                496x596 px recommended
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleCardChange}
                className="hidden"
              />
            </label>
          )}
        </div>
        {errors.cardImage && (
          <p className="text-red-500 text-xs mt-1">{errors.cardImage}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
        <div className="flex flex-col gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="require_login"
              checked={formData.require_login}
              onChange={handleInputChange}
              className="mr-2"
            />
            Require Login
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              name="exclusive_experience"
              checked={formData.exclusive_experience}
              onChange={handleInputChange}
              className="mr-2"
            />
            Exclusive Experience
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              name="best_of_indian_wildlife"
              checked={formData.best_of_indian_wildlife}
              onChange={handleInputChange}
              className="mr-2"
            />
            Best of Indian Wildlife
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              name="classic_journeys"
              checked={formData.classic_journeys}
              onChange={handleInputChange}
              className="mr-2"
            />
            Classic Journeys
          </label>
        </div>
      </div>
      {/* Itinerary Days */}
      <div className="sm:col-span-2">
        <div className="flex items-center mb-4">
          <FaCalendarDay className="text-blue-600 mr-2" size={20} />
          <label className="block text-2xl font-medium text-gray-900">
            Itinerary Days
          </label>
        </div>
        {formData.itinerary_days.map((day, index) => (
          <ItineraryDay
            key={index}
            index={index}
            day={day}
            handleDayChange={handleDayChange}
            removeDay={removeDay}
            isGoogleLoaded={isLoaded}
          />
        ))}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={addDay}
            className="p-2 rounded-full hover:bg-blue-100 transition-colors"
            title="Add Day"
          >
            <FaPlus className="text-blue-600" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
