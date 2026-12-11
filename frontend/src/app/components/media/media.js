



"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Baseurl } from "@/utils/constants";
import axiosInstance from "@/utils/axiosInstance";
import {
  FaEye,
  FaSearch,
  FaTrashAlt,
  FaTimes,
  FaCopy,
  FaUpload,
} from "react-icons/fa";
import TanstackTable from "../TanstackTable";
import Pagination from "../Pagination";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import { toast } from "react-toastify";

const Media = () => {
  const instance = axiosInstance();

  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [selectedMedia, setSelectedMedia] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  // Delete confirmation modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mediaToDelete, setMediaToDelete] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    altText: "",
    caption: "",
  });

  // Image URL
  const getImageUrl = (item) => {
    if (!item?.url) return "";

    if (
      item.url.startsWith("http://") ||
      item.url.startsWith("https://")
    ) {
      return item.url;
    }

    const backendUrl = Baseurl.replace(/\/api\/v1\/?$/, "").replace(
      /\/+$/,
      ""
    );

    return `${backendUrl}${item.url.startsWith("/") ? "" : "/"}${item.url}`;
  };

  // Fetch Media
  const fetchMedia = async () => {
    try {
      setLoading(true);

      const response = await instance.get("/media");
      const responseData = response?.data;

      let items = [];

      if (Array.isArray(responseData)) {
        items = responseData;
      } else if (Array.isArray(responseData?.data)) {
        items = responseData.data;
      } else if (Array.isArray(responseData?.media)) {
        items = responseData.media;
      } else if (Array.isArray(responseData?.results)) {
        items = responseData.results;
      }

      setMedia(items);
    } catch (error) {
      console.error("Fetch media error:", error);

      toast.error(
        error?.response?.data?.message || "Failed to load media"
      );

      setMedia([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Search Media
  const filteredMedia = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return media;

    return media.filter((item) => {
      const searchableText = [
        item.filename,
        item.title,
        item.altText,
        item.alt_text,
        item.caption,
        item.mimetype,
        item.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [media, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMedia.length / limit)
  );

  const paginatedMedia = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;

    return filteredMedia.slice(startIndex, startIndex + limit);
  }, [filteredMedia, currentPage, limit]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // View Media Details
  const handleView = (item) => {
    setSelectedMedia(item);

    setFormData({
      title: item.title || item.filename || item.name || "",
      altText: item.altText || item.alt_text || "",
      caption: item.caption || "",
    });

    setShowModal(true);
  };

  // Copy Image URL
  const handleCopyUrl = async (item) => {
    const url = getImageUrl(item);

    if (!url) {
      toast.error("Image URL not available");
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      toast.success("Image URL copied");
    } catch (error) {
      console.error("Copy URL error:", error);
      toast.error("Unable to copy URL");
    }
  };

  // Update Media Details
  const handleSaveChanges = async () => {
    if (!selectedMedia?.id) {
      toast.error("Media ID not found");
      return;
    }

    try {
      setSaving(true);

      await instance.put(`/media/${selectedMedia.id}`, {
        title: formData.title,
        altText: formData.altText,
        caption: formData.caption,
      });

      toast.success("Media details updated");
      setShowModal(false);

      await fetchMedia();
    } catch (error) {
      console.error("Update media error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Could not save media details. Check the backend update API."
      );
    } finally {
      setSaving(false);
    }
  };

  // Open Delete Confirmation Modal
  const handleDelete = (item) => {
    setMediaToDelete(item);
    setIsModalOpen(true);
  };

  // Close Delete Confirmation Modal
  const closeDeleteModal = () => {
    setIsModalOpen(false);
    setMediaToDelete(null);
  };

  // Confirm Delete
  const confirmDelete = async () => {
    if (!mediaToDelete?.id) {
      toast.error("Media ID not found");
      return;
    }

    try {
      await instance.delete(`/media/${mediaToDelete.id}`);

      toast.success("Media deleted successfully");

      setMedia((previous) =>
        previous.filter(
          (mediaItem) => mediaItem.id !== mediaToDelete.id
        )
      );

      if (selectedMedia?.id === mediaToDelete.id) {
        setShowModal(false);
        setSelectedMedia(null);
      }

      closeDeleteModal();
    } catch (error) {
      console.error("Delete media error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Delete failed. Check the backend delete API."
      );
    }
  };

  // Table Columns
  const columns = useMemo(
    () => [



      
      {
        accessorKey: "preview",
        header: "Image",
        cell: ({ row }) => {
          const item = row.original;
          const imageUrl = getImageUrl(item);

          return (
            <div className="h-16 w-16 overflow-hidden rounded border bg-gray-50">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={item.altText || item.filename || "Media"}
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-gray-400">
                  No image
                </div>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "filename",
        header: "File Name",
        cell: ({ row }) => (
          <span className="break-all font-medium">
            {row.original.filename || row.original.name || "Untitled"}
          </span>
        ),
      },
      {
        accessorKey: "mimetype",
        header: "File Type",
        cell: ({ row }) => (
          <span>
            {row.original.mimetype || row.original.type || "—"}
          </span>
        ),
      },
      {
        accessorKey: "size",
        header: "Size",
        cell: ({ row }) => {
          const size = Number(row.original.size || 0);

          return (
            <span>
              {size
                ? size >= 1024 * 1024
                  ? `${(size / (1024 * 1024)).toFixed(2)} MB`
                  : `${(size / 1024).toFixed(1)} KB`
                : "—"}
            </span>
          );
        },
      },
      {
        accessorKey: "created_at",
        header: "Uploaded",
        cell: ({ row }) => {
          const date =
            row.original.created_at || row.original.createdAt;

          return (
            <span>
              {date
                ? new Date(date).toLocaleDateString("en-IN")
                : "—"}
            </span>
          );
        },
      },
      {
        accessorKey: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div className="flex items-center gap-3">
              <button
                type="button"
                title="View details"
                onClick={() => handleView(item)}
                className="text-blue-600 hover:text-blue-800"
              >
                <FaEye size={15} />
              </button>

              <button
                type="button"
                title="Copy image URL"
                onClick={() => handleCopyUrl(item)}
                className="text-green-600 hover:text-green-800"
              >
                <FaCopy size={15} />
              </button>

              <button
                type="button"
                title="Delete image"
                onClick={() => handleDelete(item)}
                className="text-red-600 hover:text-red-800"
              >
                <FaTrashAlt size={15} />
              </button>
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <div className="p-4 sm:ml-52">
      <div className="mt-14 rounded-lg border-2 p-4 shadow-xl">

        {/* Header */}
        <div className="mb-4 flex flex-row items-center justify-between gap-3 border-b pb-3">
          <div>
            <h2 className="text-xl font-bold text-[#12344d]">
              Media Library
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your uploaded images and media files.
            </p>
          </div>

          <Link
            href="/admin/add-media"
            className="flex shrink-0 items-center justify-center gap-2 rounded bg-[#12344d] px-4 py-2 text-white transition duration-300 hover:bg-[#225a81]"
          >
            <FaUpload />
            Upload Media
          </Link>
        </div>

        {/* Total Media */}
        <div className="mb-4 rounded-md border bg-gray-50 p-3">
          <p className="text-sm text-gray-500">
            Total media files
          </p>

          <p className="mt-1 text-2xl font-bold text-[#12344d]">
            {media.length}
          </p>
        </div>

        {/* Search and Refresh */}
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search media..."
              className="w-full rounded border p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#12344d] sm:min-w-72"
            />

            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          <button
            type="button"
            onClick={fetchMedia}
            className="w-full rounded bg-[#12344d] px-4 py-2 text-white transition hover:bg-[#225a81] sm:w-auto"
          >
            Refresh
          </button>
        </div>

        {/* Media Table */}
        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading media...
          </p>
        ) : filteredMedia.length === 0 ? (
          <div className="rounded border py-10 text-center">
            <p className="font-medium text-gray-700">
              No media found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Upload images or try a different search.
            </p>

            <Link
              href="/admin/add-media"
              className="mt-4 inline-flex items-center gap-2 rounded bg-[#12344d] px-4 py-2 text-white hover:bg-[#225a81]"
            >
              <FaUpload />
              Upload Media
            </Link>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <TanstackTable
  columns={columns.filter((column) => column.id !== "serialNumber")}
  data={paginatedMedia}
  currentPage={currentPage}
  limit={limit}
/>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              onLimitChange={(newLimit) => {
                setLimit(newLimit);
                setCurrentPage(1);
              }}
              limit={limit}
            />
          </div>
        )}
      </div>

      {/* Attachment Details Modal */}
      {showModal && selectedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-semibold text-[#12344d]">
                Attachment Details
              </h2>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            <div className="grid gap-6 p-5 md:grid-cols-2">
              {/* Image Preview */}
              <div className="flex min-h-64 items-center justify-center rounded-md border bg-gray-50 p-3">
                <img
                  src={getImageUrl(selectedMedia)}
                  alt={formData.altText || formData.title || "Media"}
                  className="max-h-96 max-w-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Title
                  </label>

                  <input
                    type="text"
                    value={formData.title}
                    onChange={(event) =>
                      setFormData((previous) => ({
                        ...previous,
                        title: event.target.value,
                      }))
                    }
                    className="w-full rounded-md border px-3 py-2 outline-none focus:border-[#12344d]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Alternative Text (Alt Text)
                  </label>

                  <input
                    type="text"
                    value={formData.altText}
                    onChange={(event) =>
                      setFormData((previous) => ({
                        ...previous,
                        altText: event.target.value,
                      }))
                    }
                    placeholder="Describe the image"
                    className="w-full rounded-md border px-3 py-2 outline-none focus:border-[#12344d]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Caption
                  </label>

                  <textarea
                    value={formData.caption}
                    onChange={(event) =>
                      setFormData((previous) => ({
                        ...previous,
                        caption: event.target.value,
                      }))
                    }
                    rows={3}
                    className="w-full rounded-md border px-3 py-2 outline-none focus:border-[#12344d]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    File URL
                  </label>

                  <div className="flex gap-2">
                    <input
                      readOnly
                      value={getImageUrl(selectedMedia)}
                      className="min-w-0 flex-1 rounded-md border bg-gray-50 px-3 py-2 text-sm"
                    />

                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedMedia)}
                      className="rounded-md border px-3 hover:bg-gray-50"
                      title="Copy URL"
                    >
                      <FaCopy />
                    </button>
                  </div>
                </div>

                <div className="text-sm text-gray-500">
                  <p>
                    <strong>File:</strong>{" "}
                    {selectedMedia.filename || selectedMedia.name || "—"}
                  </p>

                  <p>
                    <strong>Type:</strong>{" "}
                    {selectedMedia.mimetype || selectedMedia.type || "—"}
                  </p>

                  <p>
                    <strong>Size:</strong>{" "}
                    {selectedMedia.size
                      ? `${(Number(selectedMedia.size) / 1024).toFixed(1)} KB`
                      : "—"}
                  </p>
                </div>

                <div className="flex flex-wrap justify-end gap-3 border-t pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-md border px-4 py-2 hover:bg-gray-50"
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveChanges}
                    className="rounded-md bg-[#12344d] px-4 py-2 text-white hover:bg-[#225a81] disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

    </div>
  );
};

export default Media;
