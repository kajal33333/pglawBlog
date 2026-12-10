
"use client";

import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

import TanstackTable from "../TanstackTable";
import Pagination from "../Pagination";
import createAxiosInstance from "@/utils/axiosInstance";

const getTagList = (response) => {
  const result = response?.data?.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (Array.isArray(result?.data)) {
    return result.data;
  }

  return [];
};

const Tags = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const instance = createAxiosInstance();

  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(() =>
    Math.max(1, Number(searchParams.get("page")) || 1)
  );

  const [limit, setLimit] = useState(10);
  const [searchText, setSearchText] = useState("");

  // Fetch tags from backend API
  const fetchTags = useCallback(async () => {
    setLoading(true);

    try {
      // Backend endpoint: GET /tags
      const response = await instance.get("/tags");
      const tagList = getTagList(response);

      setTags(tagList);
    } catch (error) {
      console.error(
        "Tags API error:",
        error.response?.data || error.message
      );

      setTags([]);

      toast.error(
        error.response?.data?.message ||
          "Tags fetch nahi ho paaye."
      );
    } finally {
      setLoading(false);
    }
  }, [instance]);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  // Search tags by name or slug
  const filteredTags = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) {
      return tags;
    }

    return tags.filter((tag) => {
      const name = String(tag.name || "").toLowerCase();
      const slug = String(tag.slug || "").toLowerCase();

      return (
        name.includes(search) ||
        slug.includes(search)
      );
    });
  }, [tags, searchText]);

  // Calculate pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTags.length / limit)
  );

  // Display tags for the current page
  const displayedTags = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;

    return filteredTags.slice(
      startIndex,
      startIndex + limit
    );
  }, [filteredTags, currentPage, limit]);

  // Keep page number valid after searching
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);

      router.replace(`?page=${totalPages}`, {
        scroll: false,
      });
    }
  }, [currentPage, totalPages, router]);

  // Pagination handlers
  const handlePageChange = (page) => {
    if (
      page >= 1 &&
      page <= totalPages &&
      page !== currentPage
    ) {
      setCurrentPage(page);

      router.push(`?page=${page}`, {
        scroll: false,
      });
    }
  };

  const handleLimitChange = (newLimit) => {
    const parsedLimit = Number(newLimit);

    if (
      !Number.isFinite(parsedLimit) ||
      parsedLimit <= 0
    ) {
      return;
    }

    setLimit(parsedLimit);
    setCurrentPage(1);

    router.replace("?page=1", {
      scroll: false,
    });
  };

  const handleSearch = () => {
    setCurrentPage(1);

    router.replace("?page=1", {
      scroll: false,
    });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  // Table columns
  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "ID",
      },
      {
        accessorKey: "name",
        header: "Tag Name",
      },
      {
        accessorKey: "slug",
        header: "Slug",
      },
    ],
    []
  );

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 mt-14 border-2 shadow-xl rounded-lg">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            WordPress Tags
          </h2>
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row justify-end items-center mb-4">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                setCurrentPage(1);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search tags..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />

            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search tags"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Tags table */}
        {loading ? (
          <p className="text-center text-gray-500 py-4">
            Loading Tags...
          </p>
        ) : displayedTags.length > 0 ? (
          <div className="mt-4">
            <TanstackTable
              columns={columns}
              data={displayedTags}
              currentPage={currentPage}
              limit={limit}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
              limit={limit}
            />
          </div>
        ) : (
          <p className="text-center text-gray-500 py-4">
            No tags found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Tags;