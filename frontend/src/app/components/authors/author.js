
"use client";

import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  FaEdit,
  FaEye,
  FaPlus,
  FaTrashAlt,
  FaSearch,
} from "react-icons/fa";
import TanstackTable from "../TanstackTable";
import Pagination from "../Pagination";
import { toast } from "react-toastify";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import ImageComponent from "../ImageComponent";
import { useSearchParams, useRouter } from "next/navigation";

const Authors = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPage = Number(searchParams.get("page")) || 1;

  const instance = axiosInstance();

  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [limit, setLimit] = useState(10);

  const [searchText, setSearchText] = useState("");

  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /*
   * IMAGE URL HELPER
   */
  const getImageUrl = (image) => {
    if (!image || typeof image !== "string") return null;

    const imagePath = image.trim();

    if (!imagePath) return null;

    // Already absolute URL
    if (
      imagePath.startsWith("http://") ||
      imagePath.startsWith("https://")
    ) {
      return imagePath;
    }

    const baseUrl = Fileurl?.replace(/\/+$/, "");
    const cleanPath = imagePath.replace(/^\/+/, "");

    if (!baseUrl) return `/${cleanPath}`;

    return `${baseUrl}/${cleanPath}`;
  };

  /*
   * GET AUTHORS
   */
  const fetchAuthors = async (search = searchText) => {
    try {
      setLoading(true);

      let response;

      if (search.trim()) {
        response = await instance.get(
          `/authors?q=${encodeURIComponent(search.trim())}`
        );
      } else {
        response = await instance.get(
          `/authors?page=${currentPage}&limit=${limit}`
        );
      }

      console.log("Authors GET response:", response?.data);

      if (response?.data?.success) {
        const data = response.data.data || [];

        setAuthors(data);

        if (!search.trim() && response.data.pagination) {
          setTotalPages(response.data.pagination.totalPages || 1);
        } else {
          setTotalPages(1);
        }
      } else {
        setAuthors([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error(
        "Error fetching authors:",
        error.response?.data || error.message
      );

      setAuthors([]);
      setTotalPages(1);

      toast.error(
        error.response?.data?.message || "Failed to fetch authors"
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * GET DATA ON PAGE / LIMIT CHANGE
   */
  useEffect(() => {
    fetchAuthors();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, limit]);

  /*
   * SEARCH
   */
  const handleSearch = () => {
    setCurrentPage(1);
    router.push("?page=1");
    fetchAuthors(searchText);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  /*
   * DELETE AUTHOR
   */
  const deleteAuthor = async () => {
    if (!deleteId) return;

    try {
      const response = await instance.delete(
        `/authors?id=${deleteId}`
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Author deleted successfully!"
        );

        setDeleteId(null);
        setIsModalOpen(false);

        fetchAuthors();
      } else {
        toast.error(
          response?.data?.message || "Failed to delete author."
        );
      }
    } catch (error) {
      console.error(
        "Error deleting author:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message || "Failed to delete author."
      );

      setIsModalOpen(false);
    }
  };

  /*
   * OPEN DELETE MODAL
   */
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsModalOpen(true);
  };

  /*
   * CLOSE DELETE MODAL
   */
  const closeModal = () => {
    setDeleteId(null);
    setIsModalOpen(false);
  };

  /*
   * TABLE COLUMNS
   */
  const columns = useMemo(
    () => [
      {
        header: "Name",
        accessorKey: "name",
      },
      {
        header: "Slug",
        accessorKey: "slug",
      },
      {
        header: "Email",
        accessorKey: "email",
        cell: ({ getValue }) => getValue() || "-",
      },
      {
        header: "Status",
        accessorKey: "status",
      },
      {
        header: "Profile Image",
        accessorKey: "profile_image",

        cell: ({ row }) => {
          // Support both possible API field names
          const profileImage =
            row.original.profile_image ||
            row.original.profilePic ||
            row.original.profile_pic ||
            null;

          const imageUrl = getImageUrl(profileImage);

          console.log("Author:", row.original.name);
          console.log("Profile Image:", profileImage);
          console.log("Final Image URL:", imageUrl);

          if (!imageUrl) {
            return (
              <ImageComponent
                src={null}
                alt="No Image Available"
              />
            );
          }

          return (
            <Link
              href={imageUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ImageComponent
                src={imageUrl}
                alt={row.original.name || "Profile Image"}
              />
            </Link>
          );
        },
      },
    ],
    []
  );

  /*
   * PAGINATION
   */
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    router.push(`?page=${page}`);
  };

  /*
   * ACTIONS
   */
  const renderActions = (author) => (
    <div className="flex space-x-3">
      <Link
        href={`/admin/authors?id=${author.id}&type=View`}
        className="text-blue-600 hover:text-blue-800"
        title="View"
      >
        <FaEye size={15} />
      </Link>

      <Link
        href={`/admin/authors?id=${author.id}&type=Edit`}
        className="text-blue-600 hover:text-blue-800"
        title="Edit"
      >
        <FaEdit size={15} />
      </Link>

      <button
        type="button"
        onClick={() => openDeleteModal(author.id)}
        className="text-red-600 hover:text-red-800"
        title="Delete"
      >
        <FaTrashAlt size={15} />
      </button>
    </div>
  );

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">

        {/* HEADER */}
        <div className="flex flex-row justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            Authors
          </h2>

          <Link
            href="/admin/add-author"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <FaPlus />
            Author
          </Link>
        </div>

        {/* SEARCH */}
        <div className="flex flex-col sm:flex-row justify-end items-center mb-4">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search author..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />

            <FaSearch
              onClick={handleSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="mt-4">
          {loading ? (
            <p className="text-center text-gray-500 py-6">
              Loading authors...
            </p>
          ) : authors.length > 0 ? (
            <>
              <TanstackTable
                columns={columns}
                data={authors}
                renderActions={renderActions}
                currentPage={currentPage}
                limit={limit}
              />

              {!searchText.trim() && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  onLimitChange={(newLimit) => {
                    setLimit(newLimit);
                    setCurrentPage(1);
                    router.push("?page=1");
                  }}
                  limit={limit}
                />
              )}
            </>
          ) : (
            <p className="text-center text-gray-500 py-6">
              No authors found.
            </p>
          )}
        </div>
      </div>

      {/* DELETE MODAL */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={deleteAuthor}
      />
    </div>
  );
};

export default Authors;
