
"use client";

import React from "react";

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/50 backdrop-blur-sm p-4">

      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">

        <h2 className="text-xl font-bold text-gray-800">
          Confirm Deletion
        </h2>

        <p className="mt-2 text-gray-600">
          Are you sure you want to delete this item?
        </p>

        <div className="mt-5 flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className="rounded bg-gray-300 px-5 py-2 text-gray-800 transition hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded bg-red-600 px-5 py-2 text-white transition hover:bg-red-700"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
