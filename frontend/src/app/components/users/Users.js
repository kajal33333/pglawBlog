






"use client";

import axiosInstance from "@/utils/axiosInstance";
import { Baseurl } from "@/utils/constants";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
import { useSearchParams, useRouter } from "next/navigation";

const Users = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const instance = axiosInstance();

  const [authors, setAuthors] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page")) || 1
  );
  const [limit, setLimit] = useState(10);
  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Use the backend base URL for profile image paths.
  const API_BASE = Baseurl.replace(/\/$/, "");
  const FILE_BASE = API_BASE.replace(/\/api\/v1\/?$/, "");

  const getImageUrl = (profilePic) => {
    if (!profilePic) return "";

    if (/^https?:\/\//i.test(profilePic)) {
      return profilePic;
    }

    // Stored path is expected to be /uploads/profiles/filename.jpg
    return `${FILE_BASE}${
      profilePic.startsWith("/") ? "" : "/"
    }${profilePic}`;
  };

  // ==========================================
  // GET ALL AUTHORS
  // ==========================================

  const fetchAuthors = useCallback(async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(currentPage),
        limit: String(limit),
      });

      if (appliedSearch.trim()) {
        params.set("q", appliedSearch.trim());
      }

      const response = await instance.get(
        `${API_BASE}/users?${params.toString()}`
      );

      if (response?.data?.success) {
        // IMPORTANT: API response key is "users", not "data".
        const authorData = Array.isArray(response.data.users)
          ? response.data.users
          : [];

        setAuthors(authorData);
        setTotalPages(
          Math.max(Number(response.data.totalPages) || 1, 1)
        );
      } else {
        setAuthors([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error("Get Authors Error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to fetch users"
      );
      setAuthors([]);
    } finally {
      setLoading(false);
    }
  }, [API_BASE, currentPage, limit, appliedSearch]);

  useEffect(() => {
    fetchAuthors();
  }, [fetchAuthors]);

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (e) => {
    e?.preventDefault();

    setCurrentPage(1);
    setAppliedSearch(searchText.trim());

    if (currentPage !== 1) {
      router.push("?page=1");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(e);
    }
  };

  // ==========================================
  // DELETE AUTHOR
  // ==========================================

  const deleteAuthor = async () => {
    if (!deleteId) return;

    try {
      const response = await instance.delete(
        `${API_BASE}/users/delete?id=${encodeURIComponent(deleteId)}`
      );

      if (response?.data?.success) {
        toast.success(
          response.data.message || "Author deleted successfully"
        );

        setIsModalOpen(false);
        setDeleteId(null);

        // Refresh list after deleting.
        await fetchAuthors();
      }
    } catch (error) {
      console.error("Delete User Error:", error);

      toast.error(
        error?.response?.data?.message || "Failed to delete user"
      );
    }
  };

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setDeleteId(null);
    setIsModalOpen(false);
  };

  // ==========================================
  // TABLE COLUMNS
  // ==========================================

  const columns = useMemo(
    () => [
      {
        header: "Username",
        accessorKey: "username",
      },
      {
        header: "First Name",
        accessorKey: "first_name",
      },
      {
        header: "Last Name",
        accessorKey: "last_name",
      },
      {
        header: "Email",
        accessorKey: "email",
      },
      {
        header: "Profile Picture",
        accessorKey: "profilePic",
        cell: ({ getValue }) => {
          const profilePic = getValue();
          const imageUrl = getImageUrl(profilePic);

          if (!imageUrl) {
            return <span className="text-gray-500">No image</span>;
          }

          return (
            <a href={imageUrl} target="_blank" rel="noreferrer">
              <img
                src={imageUrl}
                alt="Author profile"
                className="w-12 h-12 rounded-full object-cover border"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </a>
          );
        },
      },
      {
        header: "Website",
        accessorKey: "website",
        cell: ({ getValue }) => {
          const website = getValue();

          return website ? (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              Visit
            </a>
          ) : (
            "-"
          );
        },
      },
      {
        header: "Role",
        accessorKey: "role",
      },
    ],
    []
  );

  // ==========================================
  // ACTIONS
  // ==========================================

  const renderActions = (author) => (
    <div className="flex space-x-3">
      {/* <Link
        href={`/admin/view-users/${author.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="View"
      >
        <FaEye size={15} />
      </Link> */}

      <Link
        href={`/admin/edit-users?id=${author.id}`}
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

  // ==========================================
  // PAGE CHANGE
  // ==========================================

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    router.push(`?page=${page}`);
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            Users
          </h2>

          <Link
            href="/admin/add-users"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <FaPlus />
            Add Users
          </Link>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex justify-end items-center mb-4"
        >
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />

            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-label="Search users"
            >
              <FaSearch />
            </button>
          </div>
        </form>

        <div className="mt-4">
          {loading ? (
            <div className="text-center py-6">Loading users...</div>
          ) : (
            <TanstackTable
              columns={columns}
              data={authors}
              renderActions={renderActions}
              currentPage={currentPage}
              limit={limit}
            />
          )}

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
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={deleteAuthor}
      />
    </div>
  );
};

export default Users;
