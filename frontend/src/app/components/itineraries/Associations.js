import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

export const Associations = ({
  formData,
  handleCheckboxChange,
  destinations,
  hotels,
  seasons,
  travelInterests,
  holidayTypes,
  addons
}) => {
  const associationsConfig = [
    { title: "Destinations", items: destinations, selectedKey: "destination_ids" },
    { title: "Hotels", items: hotels, selectedKey: "hotel_ids" },
    { title: "Seasons", items: seasons, selectedKey: "season_ids" },
    { title: "Travel Interests", items: travelInterests, selectedKey: "travel_by_interest_ids" },
    { title: "Holiday Types", items: holidayTypes, selectedKey: "type_of_holiday_ids" },
    { title: "Immersive Add-ons", items: addons, selectedKey: "addon_ids" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {
        associationsConfig.map((association,index)=>(
          <AssociationList
          key={index}
          title={association.title}
          items={association.items}
          selectedKey={association.selectedKey}
          fieldName={association.selectedKey}
          formData={formData}
          handleCheckboxChange={handleCheckboxChange}
        />
        ))
      }
    </div>
  );
};

const AssociationList = ({
  title,
  items,
  selectedKey,
  fieldName,
  formData,
  handleCheckboxChange,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter items based on search term (case-insensitive)
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    const aSelected = formData[selectedKey].includes(a.id);
    const bSelected = formData[selectedKey].includes(b.id);
    if (aSelected && !bSelected) return -1;
    if (!aSelected && bSelected) return 1;
    return 0; // keep original order if both selected or both unselected
  });



  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
      <div className="relative mb-3">
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
        <FiSearch />
      </span>
      <input
        type="text"
        placeholder={`Search ${title}`}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10 pr-3 py-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
      <div className="max-h-64 overflow-y-auto">
        {sortedItems.map((item) => (
          <label
            key={item.id}
            className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded cursor-pointer"
          >
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-blue-600"
              checked={formData[selectedKey].includes(item.id)}
              onChange={() => handleCheckboxChange(fieldName, item.id)}
            />
            <span className="text-gray-700">{item.name}</span>
          </label>
        ))}
        {sortedItems.length === 0 && (
          <p className="text-gray-500 text-sm">No results found.</p>
        )}
      </div>
    </div>
  );
};
