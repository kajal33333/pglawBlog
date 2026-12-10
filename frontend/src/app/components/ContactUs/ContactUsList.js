"use client";
import axiosInstance from "@/utils/axiosInstance";
import { Baseurl } from "@/utils/constants";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { FaEdit, FaEye, FaTrashAlt, FaSearch } from "react-icons/fa";
import TanstackTable from "../TanstackTable";
import Pagination from "../Pagination";
import { toast } from "react-toastify";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import { useSearchParams, useRouter } from "next/navigation";

const ContactUsList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Set initial page from URL (or default to 1)
  const initialPage = Number(searchParams.get("page")) || 1;

  const instance = axiosInstance();
  const [contactsUs, setContactsUs] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [limit, setLimit] = useState(10);
  const [deleteId, setDeleteId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const fetchDestinations = async () => {
    try {
      let response;
      if (searchText.trim()) {
        // When searching, ignore pagination.
        response = await instance.get(
          Baseurl + `/contactUs?q=${searchText.trim()}`
        );
      } else {
        response = await instance.get(
          Baseurl + `/contactUs?page=${currentPage}&limit=${limit}`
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
        setContactsUs(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Trigger search when pressing Enter or clicking the search icon.
  const handleSearch = () => {
    setCurrentPage(1);
    router.push(`?page=1`);
    fetchDestinations();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const deleteDestination = async () => {
    if (!deleteId) return;
    try {
      const response = await instance.delete(`/contactUs?id=${deleteId}`);
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        fetchDestinations();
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

  const columns = useMemo(
    () => [
      {
        header: "First Name",
        accessorKey: "firstName",
      },
      {
        header: "Last Name",
        accessorKey: "lastName",
      },
      {
        header: "Phone",
        accessorKey: "phoneNumber",
      },
      {
        header: "Email",
        accessorKey: "email",
      },
    ],
    []
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    // Update URL search parameter to persist current page
    router.push(`?page=${page}`);
  };

  const renderActions = (destination) => (
    <div className="flex space-x-3">
      <Link
        href={`/admin/view-contact-us?id=${destination.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="View"
      >
        <FaEye size={15} />
      </Link>
      <Link
        href={`/admin/edit-contact-us?id=${destination.id}`}
        className="text-blue-600 hover:text-blue-800"
        title="Edit"
      >
        <FaEdit size={15} />
      </Link>
      <button
        onClick={() => openDeleteModal(destination.id)}
        className="text-red-600 hover:text-red-800"
        title="Delete"
      >
        <FaTrashAlt size={15} />
      </button>
    </div>
  );

  useEffect(() => {
    fetchDestinations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, limit]);

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            Contact Us List
          </h2>
        </div>

        {/* Responsive Search Bar with Icon on Right */}
        <div className="flex flex-row sm:flex-row justify-end items-center mb-4">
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
            data={contactsUs}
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
        onConfirm={deleteDestination}
      />
    </div>
  );
};

export default ContactUsList;
