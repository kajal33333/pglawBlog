"use client";
import axiosInstance from "@/utils/axiosInstance";
import { Baseurl, Fileurl } from "@/utils/constants";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { FaEdit, FaEye, FaPlus, FaTrashAlt, FaSearch } from "react-icons/fa";
import TanstackTable from "../TanstackTable";
import Pagination from "../Pagination";
import { toast } from "react-toastify";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import ImageComponent from "../ImageComponent";
import { useSearchParams, useRouter } from "next/navigation";
import EnableDisableModal from "../EnableDisableModal";
import { BsToggleOn, BsToggleOff } from "react-icons/bs";

const Itineraries = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Get the initial page from URL, default to 1 if not present
  const initialPage = Number(searchParams.get("page")) || 1;

  const instance = axiosInstance();
  const [itineraries, setItineraries] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [limit, setLimit] = useState(10);
  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [itineraryId, setItineraryId] = useState(null);
  const [isEnableDisableModalOpen, setIsEnableDisableModalOpen] =
    useState(false);
  const [enableDisable, setEnableDisable] = useState();

  const fetchItineraries = async () => {
    try {
      let response;
      if (searchText.trim()) {
        // When searching, ignore pagination.
        response = await instance.get(
          Baseurl + `/itinerary?q=${searchText.trim()}`
        );
      } else {
        response = await instance.get(
          Baseurl + `/itinerary?page=${currentPage}&limit=${limit}`
        );
      }
      if (response?.data?.success) {
        if (!searchText.trim() && response?.data?.pagination) {
          setCurrentPage(response.data.pagination.currentPage);
          setLimit(response.data.pagination.limit);
          setTotalPages(response.data.pagination.totalPages);
        } else {
          // Disable pagination when searching.
          setTotalPages(1);
        }
        setItineraries(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Trigger search when pressing Enter or clicking the search icon.
  const handleSearch = () => {
    setCurrentPage(1);
    router.push(`?page=1`);
    fetchItineraries();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const deleteItinerary = async () => {
    if (!deleteId) return;
    try {
      const response = await instance.delete(`/itinerary?id=${deleteId}`);
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        fetchItineraries();
      }
    } catch (error) {
      console.log(error);
    }
    setIsModalOpen(false);
  };

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setDeleteId(null);
    setIsModalOpen(false);
  };

  const enableDisableItinerary = async () => {
    if (!itineraryId) return;
    try {
      const response = await instance.put(
        `/itinerary/active_inactive?id=${itineraryId}`,
        {
          isActive: enableDisable == true ? false : true,
        }
      );
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        fetchItineraries();
      }
    } catch (error) {
      console.log(error);
    }
    setIsEnableDisableModalOpen(false);
  };

  const openEnableDisableModal = (id) => {
    setItineraryId(id);
    setIsEnableDisableModalOpen(true);
  };

  const closeEnableDiableModal = () => {
    setItineraryId(null);
    setIsEnableDisableModalOpen(false);
  };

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
        header: "Status",
        accessorKey: "isActive",
        cell: ({ getValue }) => {
          const isActive = getValue();

          return (
            <span
              className={`px-2 py-0.5 text-sm font-medium border rounded-md ${
                isActive
                  ? "text-green-600 border-green-600"
                  : "text-red-600 border-red-600"
              }`}
            >
              {isActive ? "Active" : "Inactive"}
            </span>
          );
        },
      },
      {
        header: "Banner Image",
        accessorKey: "banner_image",
        cell: ({ getValue, row }) => {
          const banner_image = getValue();
          const imageUrl = banner_image ? `${Fileurl}${banner_image}` : null;

          return imageUrl ? (
            <Link
              href={imageUrl}
              target="_blank"
              rel="noreferrer"
              key={`${row.original.id}-banner`}
            >
              <ImageComponent src={imageUrl} alt="Banner Image" />
            </Link>
          ) : (
            <ImageComponent src={null} alt="No Image Available" />
          );
        },
      },
    ],
    []
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    // Update URL to persist the current page
    router.push(`?page=${page}`);
  };

  const renderActions = (itinerary) => (
    <div className="flex space-x-3">
      <Link
        href={`/custom_itinerary/${itinerary.slug}`}
        className="text-blue-600 hover:text-blue-800"
        title="Preview"
        target="_black"
      >
        <FaEye size={15} />
      </Link>
      <Link
        href={`/admin/edit-itinerary?id=${itinerary.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="Edit"
      >
        <FaEdit size={15} />
      </Link>
      <button
        onClick={() => {
          setEnableDisable(itinerary.isActive);
          openEnableDisableModal(itinerary.id);
        }}
        className="text-red-600 hover:text-red-800"
        title={`${itinerary.isActive == true ? "Disable" : "Enable"} `}
      >
        {itinerary.isActive == true ? (
          <BsToggleOn size={18} />
        ) : (
          <BsToggleOff size={18} />
        )}
      </button>
      <button
        onClick={() => openDeleteModal(itinerary.id)}
        className="text-red-600 hover:text-red-800"
        title="Delete"
      >
        <FaTrashAlt size={15} />
      </button>
    </div>
  );

  useEffect(() => {
    fetchItineraries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, limit]);

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header Section */}
        <div className="flex flex-row sm:flex-row justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">Itineraries</h2>
          <Link
            href="/admin/add-itinerary"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <FaPlus /> Itinerary
          </Link>
        </div>

        {/* Responsive Search Bar with Icon on Right */}
        <div className="flex flex-col sm:flex-row justify-end items-center mb-4">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search..."
              className="w-full border p-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-[#12344d]"
            />
            <FaSearch
              onClick={handleSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Table Section */}
        <div className="mt-4">
          <TanstackTable
            columns={columns}
            data={itineraries}
            renderActions={renderActions}
            currentPage={currentPage}
            limit={limit}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onLimitChange={(newLimit) => {
              setLimit(newLimit);
              setCurrentPage(1);
              router.push(`?page=1`);
            }}
            limit={limit}
          />
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={deleteItinerary}
      />
      <EnableDisableModal
        isOpen={isEnableDisableModalOpen}
        onClose={closeEnableDiableModal}
        onConfirm={enableDisableItinerary}
        enableDisable={enableDisable}
        type="Itinerary"
      />
    </div>
  );
};

export default Itineraries;
