"use client";

import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  FaEdit,
  FaPlus,
  FaTrashAlt,
  FaSearch,
} from "react-icons/fa";
import { toast } from "react-toastify";

import TanstackTable from "../TanstackTable";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import Pagination from "../Pagination";
import createAxiosInstance from "@/utils/axiosInstance";

const getCategoryList = (response) => {
  const result = response?.data?.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (Array.isArray(result?.data)) {
    return result.data;
  }

  return [];
};

const Category = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const instance = createAxiosInstance();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [currentPage, setCurrentPage] = useState(() =>
    Math.max(1, Number(searchParams.get("page")) || 1)
  );

  const [limit, setLimit] = useState(10);
  const [searchText, setSearchText] = useState("");

  // Fetch categories from API
  const fetchCategories = useCallback(async () => {
    setLoading(true);

    try {
      const response = await instance.get("/categories");
      const categoryList = getCategoryList(response);

      setCategories(categoryList);
    } catch (error) {
      console.error(
        "Categories API error:",
        error.response?.data || error.message
      );

      setCategories([]);

      toast.error(
        error.response?.data?.message ||
          "Categories fetch nahi ho paayi."
      );
    } finally {
      setLoading(false);
    }
  }, [instance]);

  // Fetch on mount and when the stable API function changes
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Search categories locally
  const filteredCategories = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) {
      return categories;
    }

    return categories.filter((category) =>
      String(category.name || "")
        .toLowerCase()
        .includes(search)
    );
  }, [categories, searchText]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / limit)
  );

  // Show only current page's categories
  const displayedCategories = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;

    return filteredCategories.slice(
      startIndex,
      startIndex + limit
    );
  }, [filteredCategories, currentPage, limit]);

  // Keep the current page valid after searching or deleting
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);

      router.replace(`?page=${totalPages}`, {
        scroll: false,
      });
    }
  }, [currentPage, totalPages, router]);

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

    router.push("?page=1", {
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

  // Delete modal handlers
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isDeleting) {
      return;
    }

    setDeleteId(null);
    setIsModalOpen(false);
  };

  // Delete category
  const deleteCategory = async () => {
    if (
      deleteId === null ||
      deleteId === undefined ||
      isDeleting
    ) {
      return;
    }
  
    setIsDeleting(true);
  
    try {
      // Delete category API
      const response = await instance.delete(
        `/categories/${deleteId}`
      );
  
      if (response?.data?.success) {
        toast.success(
          response.data.message || "Category deleted successfully!"
        );
  
        setCategories((previousCategories) =>
          previousCategories.filter(
            (category) => String(category.id) !== String(deleteId)
          )
        );
  
        setDeleteId(null);
        setIsModalOpen(false);
      } else {
        toast.error(
          response?.data?.message || "Failed to delete category."
        );
      }
    } catch (error) {
      console.error("Delete category error:", {
        status: error?.response?.status,
        response: error?.response?.data,
        message: error?.message,
      });
  
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete category."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "ID",
      },
      {
        accessorKey: "name",
        header: "Category Name",
      },
      {
        accessorKey: "slug",
        header: "Slug",
      },
      {
        accessorKey: "status",
        header: "Status",
      },
    ],
    []
  );

  const renderActions = (category) => (
    <div className="flex space-x-4">
      <Link
        href={`/admin/edit-category?id=${category.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="Edit"
      >
        <FaEdit size={15} />
      </Link>

      <button
        type="button"
        onClick={() => openDeleteModal(category.id)}
        className="text-red-600 hover:text-red-800"
        title="Delete"
      >
        <FaTrashAlt size={15} />
      </button>
    </div>
  );

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 mt-14 border-2 shadow-xl rounded-lg">
        {/* Header */}
        <div className="flex flex-row justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            Categories
          </h2>

          <Link
            href="/admin/add-category"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <FaPlus />
            Category
          </Link>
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
              placeholder="Search categories..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />

            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search categories"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <p className="text-center text-gray-500 py-4">
            Loading Categories...
          </p>
        ) : displayedCategories.length > 0 ? (
          <div className="mt-4">
            <TanstackTable
              columns={columns}
              data={displayedCategories}
              renderActions={renderActions}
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
            No categories found.
          </p>
        )}
      </div>

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={deleteCategory}
      />
    </div>
  );
};

export default Category;