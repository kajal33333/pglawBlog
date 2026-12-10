import React from "react";

const EnableDisableModal = ({ isOpen, onClose, onConfirm,enableDisable,type }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-bold text-gray-800">Confirm {enableDisable ? "Disable" : "Enable"} </h2>
        <p className="text-gray-600 mt-2">Are you sure you want to {enableDisable ? "disable" : "enable"} this {type}?</p>
        <div className="flex justify-end mt-4 space-x-3">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded transition duration-200"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition duration-200"
          >
            {enableDisable ? "Disable" : "Enable"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnableDisableModal;
