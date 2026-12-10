'use client';
import React from 'react';

const Limit = ({ onLimitChange, limit }) => {
  return (
    <div className="flex items-center">
      <label htmlFor="limit-select" className="mr-2 text-sm text-gray-700">
        Rows:
      </label>
      <select
        id="limit-select"
        value={limit}
        onChange={(e) => onLimitChange(parseInt(e.target.value, 10))}
        className="border border-gray-300 rounded p-1 text-sm"
      >
        {[5, 10, 15, 20, 25, 30].map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Limit;
