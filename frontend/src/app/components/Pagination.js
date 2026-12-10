"use client";
import React from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Limit from "./Limit";

const Pagination = ({
  onLimitChange,
  limit,
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}) => {
  const range = (start, end) => {
    const output = [];
    for (let i = start; i <= end; i++) {
      output.push(i);
    }
    return output;
  };

  const paginationRange = () => {
    const totalPageNumbers = siblingCount * 2 + 5;
    if (totalPages <= totalPageNumbers) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);
    const showLeftEllipsis = leftSiblingIndex > 2;
    const showRightEllipsis = rightSiblingIndex < totalPages - 1;
    const pages = [];

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftItemCount = siblingCount * 2 + 3;
      const leftRange = range(1, leftItemCount);
      pages.push(...leftRange);
      pages.push("...");
      pages.push(totalPages);
    } else if (showLeftEllipsis && !showRightEllipsis) {
      pages.push(1);
      pages.push("...");
      const rightRange = range(totalPages - (siblingCount * 2 + 2), totalPages);
      pages.push(...rightRange);
    } else if (showLeftEllipsis && showRightEllipsis) {
      pages.push(1);
      pages.push("...");
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      pages.push(...middleRange);
      pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = paginationRange();

  return (
    <div className="mt-4 flex flex-col md:flex-row items-center justify-between">
      <div className="w-full md:w-auto mb-2 md:mb-0">
        <Limit onLimitChange={onLimitChange} limit={limit} />
      </div>
      <div className="w-full md:w-auto overflow-x-auto">
        <nav className="inline-flex -space-x-px">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            title="Previous"
            disabled={currentPage === 1}
            className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
          >
            <HiChevronLeft size={20} />
          </button>

          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={index}
                  className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300"
                >
                  {page}
                </span>
              );
            }
            return (
              <button
                key={index}
                onClick={() => onPageChange(page)}
                className={`px-3 py-2 leading-tight border border-gray-300 ${
                  currentPage === page
                    ? "bg-[#12344d] text-white"
                    : "bg-white text-gray-500"
                } hover:bg-[#225a81] hover:text-gray-100`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            title="Next"
            className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
          >
            <HiChevronRight size={20} />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
