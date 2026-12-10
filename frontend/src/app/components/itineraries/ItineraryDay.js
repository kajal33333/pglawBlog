"use client";

import { useState } from "react";
import { Autocomplete } from "@react-google-maps/api";
import MDEditor from "@uiw/react-md-editor";
import {
  FaCalendarDay,
  FaGlobe,
  FaMapMarkerAlt,
  FaRegStickyNote,
  FaTrash,
} from "react-icons/fa";

export const ItineraryDay = ({
  index,
  day,
  handleDayChange,
  removeDay,
  isGoogleLoaded,
}) => {
  const [searchValue, setSearchValue] = useState(day.location || "");
  const [autocomplete, setAutocomplete] = useState(null);

  const onLoad = (autoC) => setAutocomplete(autoC);

  const onPlaceChanged = () => {
    debugger
    if (autocomplete) {
      debugger
      const place = autocomplete.getPlace();
      if (place.geometry) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        handleDayChange(index, "location", place.formatted_address);
        handleDayChange(index, "latitude", lat.toString());
        handleDayChange(index, "longitude", lng.toString());
        setSearchValue(place.formatted_address);
      }
    }
  };

  if (!isGoogleLoaded) return null; // Render nothing until Google Maps is loaded

  return (
    <div className="relative border rounded-lg shadow-sm p-4 mb-4 bg-white">
      <button
        type="button"
        onClick={() => removeDay(index)}
        className="absolute top-2 right-2 p-2 rounded-full hover:bg-red-100 transition-colors"
        title="Remove Day"
      >
        <FaTrash className="text-red-600" size={18} />
      </button>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center">
          <FaCalendarDay className="text-gray-500 mr-2" size={16} />
          <div className="w-full">
            <label className="block mb-1 text-sm text-gray-700">Day</label>
            <input
              type="number"
              value={day.day}
              onChange={(e) => handleDayChange(index, "day", e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>
        </div>
        <div className="flex items-center">
          <FaMapMarkerAlt className="text-gray-500 mr-2" size={16} />
          <div className="w-full">
            <label className="block mb-1 text-sm text-gray-700">Location</label>
            <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
              <input
                type="text"
                value={searchValue}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                  handleDayChange(index, "location", e.target.value);
                }}
                placeholder="Search Places ..."
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                  }
                }}
              />
            </Autocomplete>
          </div>
        </div>
        <div className="flex items-center">
          <FaGlobe className="text-gray-500 mr-2" size={16} />
          <div className="w-full">
            <label className="block mb-1 text-sm text-gray-700">Latitude</label>
            <input
              type="number"
              step="any"
              value={day.latitude}
              onChange={(e) =>
                handleDayChange(index, "latitude", e.target.value)
              }
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>
        </div>
        <div className="flex items-center">
          <FaGlobe className="text-gray-500 mr-2" size={16} />
          <div className="w-full">
            <label className="block mb-1 text-sm text-gray-700">Longitude</label>
            <input
              type="number"
              step="any"
              value={day.longitude}
              onChange={(e) =>
                handleDayChange(index, "longitude", e.target.value)
              }
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>
        </div>
        <div className="sm:col-span-2 flex items-center">
          <FaRegStickyNote className="text-gray-500 mr-2" size={16} />
          <div className="w-full">
            <label className="block mb-1 text-sm text-gray-700">
              Day Description
            </label>
            <div data-color-mode="light">
            <MDEditor
              value={day.day_description}
              onChange={(value) =>
                handleDayChange(index, "day_description", value)
              }
              height={150}
            />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};