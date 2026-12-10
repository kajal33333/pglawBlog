
"use client";

import React, { useEffect, useState } from "react";
import TanstackTable from "../TanstackTable";
import Link from "next/link";
import { Baseurl } from "../../../utils/constants";
import createAxiosInstance from "../../../utils/axiosInstance";
import {
  FaEdit,
  FaPlus,
  FaTrashAlt,
  FaSearch,
} from "react-icons/fa";
import { toast } from "react-toastify";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import Pagination from "../Pagination";
import { useSearchParams, useRouter } from "next/navigation";

const Posts = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPage =
    Number(searchParams.get("page")) || 1;

  const axios = createAxiosInstance();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] =
    useState(initialPage);

  const [limit, setLimit] = useState(10);
  const [searchText, setSearchText] = useState("");

  // =====================================================
  // FETCH POSTS
  // =====================================================

  const fetchPosts = async () => {
    try {
      setLoading(true);

      let response;

      if (searchText.trim()) {
        response = await axios.get(
          `/posts?q=${encodeURIComponent(
            searchText.trim()
          )}`
        );
      } else {
        response = await axios.get(
          `/posts?page=${currentPage}&limit=${limit}`
        );
      }

      if (response?.data?.success) {
        setPosts(response.data.data || []);

        if (
          !searchText.trim() &&
          response.data.pagination
        ) {
          setTotalPages(
            response.data.pagination.totalPages || 1
          );
        } else {
          setTotalPages(1);
        }
      }
    } catch (error) {
      console.error("Error fetching posts:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch posts."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL / PAGINATION FETCH
  // =====================================================

  useEffect(() => {
    if (!searchText.trim()) {
      fetchPosts();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, limit]);

  // =====================================================
  // SEARCH
  // =====================================================

  const handleSearch = () => {
    setCurrentPage(1);
    router.push("?page=1");
    fetchPosts();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // =====================================================
  // DELETE POST
  // =====================================================

  const deletePost = async () => {
    if (!deleteId) return;

    try {
      const response = await axios.delete(
        `/posts?id=${deleteId}`
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message ||
            "Post deleted successfully"
        );

        setIsModalOpen(false);
        setDeleteId(null);

        fetchPosts();
      }
    } catch (error) {
      console.error("Error deleting post:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to delete post."
      );

      setIsModalOpen(false);
    }
  };

  // =====================================================
  // OPEN DELETE MODAL
  // =====================================================

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsModalOpen(true);
  };

  // =====================================================
  // CLOSE DELETE MODAL
  // =====================================================

  const closeModal = () => {
    setDeleteId(null);
    setIsModalOpen(false);
  };

  // =====================================================
  // TABLE COLUMNS
  // =====================================================

  const columns = [
    {
      accessorKey: "featuredImage",
      header: "Image",
      cell: ({ row }) => {
        const image = row.original.featuredImage;
  
        if (!image) {
          return <span className="text-gray-400">No Image</span>;
        }
  
        return (
          <img
          src={
            image.startsWith("/images/uploads/")
              ? `${Baseurl.replace("/api/v1", "")}${image}`
              : `${Baseurl.replace("/api/v1", "")}/uploads/${image.replace(/^\/+/, "")}`
          }
          alt={row.original.title || "Post"}
          className="w-16 h-12 rounded object-cover"
        />
        );
      },
    },
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "slug",
      header: "Slug",
    },
    {
      accessorKey: "categoryId",
      header: "Category",
    },
   
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "publishedAt",
      header: "Published At",
    },
  ];

  // =====================================================
  // PAGE CHANGE
  // =====================================================

  const handlePageChange = (page) => {
    if (
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);
      router.push(`?page=${page}`);
    }
  };

  // =====================================================
  // ACTIONS
  // =====================================================

  const renderActions = (post) => (
    <div className="flex space-x-4">

      {/* Edit */}
      <Link
        href={`/admin/edit-post?id=${post.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="Edit"
      >
        <FaEdit size={15} />
      </Link>

      {/* Delete */}
      <button
        onClick={() =>
          openDeleteModal(post.id)
        }
        className="text-red-600 hover:text-red-800"
        title="Delete"
      >
        <FaTrashAlt size={15} />
      </button>

    </div>
  );

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="p-4 sm:ml-52">

      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">

        {/* Header */}
        <div className="flex flex-row sm:flex-row justify-between items-center border-b pb-3 mb-4">

          <h2 className="text-xl text-[#12344d] font-bold mb-2 sm:mb-0">
            Posts
          </h2>

          <Link
            href="/admin/add-post"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <FaPlus />
            Post
          </Link>

        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row justify-end items-center mb-4">

          <div className="relative w-full sm:w-auto">

            <input
              type="text"
              value={searchText}
              onChange={(e) =>
                setSearchText(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Search posts..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />

            <FaSearch
              onClick={handleSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
            />

          </div>

        </div>

        {/* Table */}
        {loading ? (
          <p className="text-center text-gray-500">
            Loading posts...
          </p>
        ) : (
          <div className="mt-4">

            <TanstackTable
              columns={columns}
              data={posts}
              renderActions={renderActions}
              currentPage={currentPage}
              limit={limit}
            />

            {/* Pagination */}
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

          </div>
        )}

      </div>

      {/* Delete Confirmation */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={deletePost}
      />

    </div>
  );
};

export default Posts;
