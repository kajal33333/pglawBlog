import { Fileurl } from "@/utils/constants";
import Link from "next/link";
import React, { useState } from "react";

const Document = ({ files }) => {
  // State to manage "show more" for each file's description
  const [expanded, setExpanded] = useState({});

  const toggleDescription = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="document-table mt-6">
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                File
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {files.map((file) => (
              <tr key={file.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 max-w-xs">
                  <div
                    className={`text-gray-700 text-sm ${
                      expanded[file.id] ? "" : "line-clamp-2"
                    }`}
                  >
                    {file.description}
                  </div>
                  {file.description.length > 100 && (
                    <button
                      onClick={() => toggleDescription(file.id)}
                      className="text-blue-500 hover:text-blue-700 text-sm font-medium mt-1 focus:outline-none"
                    >
                      {expanded[file.id] ? "Show Less" : "Show More"}
                    </button>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link
                    href={`${Fileurl}${file.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800 hover:underline font-medium"
                  >
                    {file.file.split("/").pop()}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Document;