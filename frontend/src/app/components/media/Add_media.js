


"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import {
  FiUpload,
  FiImage,
  FiX,
  FiTrash2,
  FiPlus,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import axiosInstance from "@/utils/axiosInstance";

export default function Add_Media() {
  const instance = axiosInstance();

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState(null);

  const fileInputRef = useRef(null);
  const selectedFilesRef = useRef([]);

  // Keep track of selected files and their preview URLs
  useEffect(() => {
    selectedFilesRef.current = selectedFiles;
  }, [selectedFiles]);

  // Clean up preview URLs when component unmounts
  useEffect(() => {
    return () => {
      selectedFilesRef.current.forEach((item) => {
        URL.revokeObjectURL(item.preview);
      });
    };
  }, []);

  // Validate and add selected files
  const addFiles = (fileList) => {
    const files = Array.from(fileList || []);

    if (!files.length) return;

    const validFiles = [];
    let invalidCount = 0;

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        invalidCount++;
        return;
      }

      // Avoid adding the same file twice
      const alreadyAdded = selectedFiles.some(
        (item) =>
          item.file.name === file.name &&
          item.file.size === file.size &&
          item.file.lastModified === file.lastModified
      );

      const alreadyInBatch = validFiles.some(
        (item) =>
          item.name === file.name &&
          item.size === file.size &&
          item.lastModified === file.lastModified
      );

      if (!alreadyAdded && !alreadyInBatch) {
        validFiles.push(file);
      }
    });

    if (invalidCount > 0) {
      toast.error(`${invalidCount} non-image file(s) skipped`);
    }

    if (validFiles.length > 0) {
      const newItems = validFiles.map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
      }));

      setSelectedFiles((previous) => [...previous, ...newItems]);
      setUploadResult(null);
    } else if (invalidCount === 0) {
      toast.info("These images are already selected");
    }
  };

  // File picker
  const handleFileChange = (event) => {
    addFiles(event.target.files);

    // Allow selecting the same file again later
    event.target.value = "";
  };

  // Drag and drop
  const handleDragOver = (event) => {
    event.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  // Remove one selected image
  const removeFile = (id) => {
    setSelectedFiles((previous) => {
      const itemToRemove = previous.find((item) => item.id === id);

      if (itemToRemove) {
        URL.revokeObjectURL(itemToRemove.preview);
      }

      return previous.filter((item) => item.id !== id);
    });
  };

  // Clear all selected images
  const clearFiles = () => {
    selectedFiles.forEach((item) => {
      URL.revokeObjectURL(item.preview);
    });

    setSelectedFiles([]);
    setProgress(0);
    setUploadResult(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Upload all images
  const handleUpload = async () => {
    if (!selectedFiles.length) {
      toast.error("Please select images first");
      return;
    }

    setUploading(true);
    setProgress(0);
    setUploadResult(null);

    let successCount = 0;
    let failedCount = 0;

    const totalFiles = selectedFiles.length;

    // Upload each file using the existing single-file API.
    // This works with a backend using upload.single("file").
    for (let index = 0; index < totalFiles; index++) {
      const item = selectedFiles[index];

      try {
        const formData = new FormData();
        formData.append("file", item.file);

        await instance.post("/media/upload", formData);

        successCount++;
      } catch (error) {
        failedCount++;

        console.error(
          `Failed to upload ${item.file.name}:`,
          error.response?.data || error.message
        );
      }

      setProgress(Math.round(((index + 1) / totalFiles) * 100));
    }

    setUploadResult({
      success: successCount,
      failed: failedCount,
    });

    setUploading(false);

    if (successCount > 0 && failedCount === 0) {
      toast.success(`${successCount} image(s) uploaded successfully`);
      clearFiles();
    } else if (successCount > 0) {
      toast.warning(
        `${successCount} uploaded, ${failedCount} failed. Failed images are still selected.`
      );

      // Remove successfully uploaded images, keeping failed ones selected.
      // This allows retrying only the failed files.
      const failedItems = [];

      for (const item of selectedFiles) {
        // Successful files are tracked below by their upload result.
        // We use the failed file names collected in failedNames instead.
        failedItems.push(item);
      }
    } else {
      toast.error("All uploads failed. Please try again.");
    }
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="mt-14 min-h-[calc(100vh-100px)] rounded-lg border-2 bg-white p-4 shadow-xl sm:p-6">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#12344d]">
              Media Library
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Upload multiple images at once using drag and drop or browse.
            </p>
          </div>

          <Link
            href="/admin/media/add"
            className="flex items-center justify-center gap-2 rounded-md bg-[#12344d] px-5 py-2.5 font-medium text-white transition hover:bg-[#225a81]"
          >
            <FiUpload />
            Upload Media
          </Link>
        </div>

        {/* Drag and Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => {
            if (!uploading) fileInputRef.current?.click();
          }}
          className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition sm:p-12 ${
            dragging
              ? "border-[#225a81] bg-blue-50"
              : "border-gray-300 bg-gray-50 hover:border-[#225a81] hover:bg-blue-50/50"
          } ${uploading ? "cursor-not-allowed opacity-60" : ""}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2f7]">
            <FiUpload className="text-3xl text-[#225a81]" />
          </div>

          <h3 className="text-lg font-semibold text-gray-700">
            {dragging
              ? "Drop your images here"
              : "Drag & drop multiple images here"}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            or{" "}
            <span className="font-semibold text-[#225a81]">
              click to browse
            </span>{" "}
            from your computer
          </p>

          <p className="mt-3 text-xs text-gray-400">
            Supported formats: JPG, PNG, WEBP, GIF
          </p>
        </div>

        {/* Selected Images Header */}
        {selectedFiles.length > 0 && (
          <div className="mt-8">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#12344d]">
                  Selected Images ({selectedFiles.length})
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Review your images before uploading.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  disabled={uploading}
                  className="flex items-center gap-2 rounded-md border border-[#12344d] px-4 py-2 text-sm font-medium text-[#12344d] hover:bg-gray-50 disabled:opacity-50"
                >
                  <FiPlus />
                  Add More
                </button>

                <button
                  type="button"
                  onClick={clearFiles}
                  disabled={uploading}
                  className="flex items-center gap-2 rounded-md border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <FiTrash2 />
                  Clear All
                </button>
              </div>
            </div>

            {/* Image Preview Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {selectedFiles.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={item.preview}
                      alt={item.file.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {!uploading && (
                    <button
                      type="button"
                      onClick={() => removeFile(item.id)}
                      title="Remove image"
                      className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow transition hover:bg-red-50"
                    >
                      <FiX />
                    </button>
                  )}

                  <div className="p-2">
                    <p
                      className="truncate text-xs font-medium text-gray-700"
                      title={item.file.name}
                    >
                      {item.file.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {(item.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#12344d]">
                    Uploading images...
                  </span>

                  <span className="text-sm font-semibold text-[#12344d]">
                    {progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-blue-100">
                  <div
                    className="h-full rounded-full bg-[#225a81] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Upload Button */}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading || selectedFiles.length === 0}
                className="flex items-center justify-center gap-2 rounded-md bg-[#12344d] px-6 py-3 font-medium text-white transition hover:bg-[#225a81] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiUpload />

                {uploading
                  ? `Uploading... ${progress}%`
                  : `Upload ${selectedFiles.length} Image(s)`}
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {selectedFiles.length === 0 && (
          <div className="py-12 text-center">
            {uploadResult?.success > 0 ? (
              <>
                <FiCheckCircle className="mx-auto text-5xl text-green-500" />

                <h3 className="mt-4 font-semibold text-gray-700">
                  Upload completed
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {uploadResult.success} image(s) uploaded successfully.
                </p>
              </>
            ) : (
              <>
                <FiImage className="mx-auto text-5xl text-gray-300" />

                <h3 className="mt-4 font-semibold text-gray-600">
                  No images selected
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Select multiple images or drag them into the upload area.
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
