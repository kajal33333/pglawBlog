"use client";
import React, { useEffect, useState } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";
import { FaTimes } from "react-icons/fa";
import ButtonLoader from "@/app/components/ButtonLoader";
import ImageComponent from "@/app/components/ImageComponent";

const AgentResources = () => {
  const instance = axiosInstance();
  const [activeTab, setActiveTab] = useState("gallery");

  // Gallery State
  const [gallery, setGallery] = useState([]);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [isSubmittingGallery, setIsSubmittingGallery] = useState(false);

  // Documents State
  const [documents, setDocuments] = useState([]);
  const [docFiles, setDocFiles] = useState([]);
  const [docPreviews, setDocPreviews] = useState([]);
  const [docDescriptions, setDocDescriptions] = useState([]);
  const [isSubmittingDocuments, setIsSubmittingDocuments] = useState(false);

  // Fetch gallery images from backend
  const fetchGallery = async () => {
    try {
      const response = await instance.get("/agentGallery");
      if (response?.data?.success) {
        setGallery(response.data.data);
      }
    } catch (error) {
      console.log("Error fetching gallery:", error);
    }
  };

  // Fetch documents from backend
  const fetchDocuments = async () => {
    try {
      const response = await instance.get("/agentDocument");
      if (response?.data?.success) {
        setDocuments(response.data.data);
      }
    } catch (error) {
      console.log("Error fetching documents:", error);
    }
  };

  useEffect(() => {
    fetchGallery();
    fetchDocuments();
  }, []);

  // Handle gallery file selection
  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files);
    setGalleryFiles(files);
    setGalleryPreviews(
      files.map((file) => ({
        url: URL.createObjectURL(file),
        name: file.name,
      }))
    );
  };

  // Remove selected gallery file (before upload)
  const removeSelectedGallery = (index) => {
    const updatedFiles = [...galleryFiles];
    updatedFiles.splice(index, 1);
    setGalleryFiles(updatedFiles);

    const updatedPreviews = [...galleryPreviews];
    updatedPreviews.splice(index, 1);
    setGalleryPreviews(updatedPreviews);
  };

  // Handle document file selection
  const handleDocChange = (e) => {
    const files = Array.from(e.target.files);
    setDocFiles(files);
    setDocPreviews(files.map((file) => file.name));
    setDocDescriptions(files.map(() => ""));
  };

  // Handle description change for a specific document
  const handleDescriptionChange = (index, value) => {
    const updatedDescriptions = [...docDescriptions];
    updatedDescriptions[index] = value;
    setDocDescriptions(updatedDescriptions);
  };

  // Remove selected document file (before upload)
  const removeSelectedDoc = (index) => {
    const updatedFiles = [...docFiles];
    updatedFiles.splice(index, 1);
    setDocFiles(updatedFiles);

    const updatedPreviews = [...docPreviews];
    updatedPreviews.splice(index, 1);
    setDocPreviews(updatedPreviews);

    const updatedDescriptions = [...docDescriptions];
    updatedDescriptions.splice(index, 1);
    setDocDescriptions(updatedDescriptions);
  };

  // Submit gallery uploads
  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingGallery(true);
    const formData = new FormData();

    // Append gallery files
    galleryFiles.forEach((file) => formData.append("gallery", file));

    // Append names (filenames without extension)
    const names = galleryFiles.map((file) => {
      const nameWithoutExt = file.name.split(".").slice(0, -1).join(".");
      return nameWithoutExt || `Image_${Date.now()}`;
    });
    formData.append("names", JSON.stringify(names));

    try {
      const response = await instance.post("/agentGallery", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response?.data?.success) {
        setGalleryFiles([]);
        setGalleryPreviews([]);
        fetchGallery();
      }
    } catch (error) {
      console.log("Gallery upload error:", error);
    } finally {
      setIsSubmittingGallery(false);
    }
  };

  // Submit document uploads
  const handleDocSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingDocuments(true);
    const formData = new FormData();
    docFiles.forEach((file) => formData.append("documents", file));
    formData.append("descriptions", JSON.stringify(docDescriptions));
    try {
      const response = await instance.post("/agentDocument", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response?.data?.success) {
        setDocFiles([]);
        setDocPreviews([]);
        setDocDescriptions([]);
        fetchDocuments();
      }
    } catch (error) {
      console.log("Documents upload error:", error);
    } finally {
      setIsSubmittingDocuments(false);
    }
  };

  // Delete gallery image
  const handleDeleteGallery = async (id) => {
    try {
      const response = await instance.delete(`/agentGallery?id=${id}`);
      if (response?.data?.success) {
        fetchGallery();
      }
    } catch (error) {
      console.log("Error deleting gallery image:", error);
    }
  };

  // Delete document
  const handleDeleteDocument = async (id) => {
    try {
      const response = await instance.delete(`/agentDocument?id=${id}`);
      if (response?.data?.success) {
        fetchDocuments();
      }
    } catch (error) {
      console.log("Error deleting document:", error);
    }
  };

  return (
    <div className="p-6 sm:ml-52 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Agent Resources</h2>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex border-b border-gray-300">
          <button
            className={`px-6 py-3 text-lg font-semibold transition-colors duration-200 ${
              activeTab === "gallery"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
            onClick={() => setActiveTab("gallery")}
          >
            Gallery
          </button>
          <button
            className={`px-6 py-3 text-lg font-semibold transition-colors duration-200 ${
              activeTab === "documents"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
            onClick={() => setActiveTab("documents")}
          >
            Documents
          </button>
        </div>
      </div>

      {/* Gallery Tab */}
      {activeTab === "gallery" && (
        <div className="space-y-8">
          {/* Gallery Upload Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Upload Gallery Images
            </h3>
            <form onSubmit={handleGallerySubmit}>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleGalleryChange}
                className="mb-4 w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryPreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <ImageComponent
                      src={preview.url}
                      alt={preview.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-105"
                    />
                    <p className="text-sm mt-2 text-gray-600 truncate">
                      {preview.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeSelectedGallery(index)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <FaTimes size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="submit"
                disabled={isSubmittingGallery}
                className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:bg-blue-400"
              >
                {isSubmittingGallery ? (
                  <ButtonLoader />
                ) : (
                  "Upload Gallery Images"
                )}
              </button>
            </form>
          </div>

          {/* Existing Gallery Images */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Existing Gallery Images
            </h3>
            {gallery.length === 0 ? (
              <p className="text-gray-500">No gallery images uploaded.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.map((img) => (
                  <div key={img.id} className="relative group">
                    <ImageComponent
                      src={Fileurl + img.image}
                      alt={img.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-105"
                    />
                    <p className="text-sm mt-2 text-gray-600 truncate">
                      {img.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(img.id)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <FaTimes size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "documents" && (
        <div className="space-y-8">
          {/* Documents Upload Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Upload Documents (PDF/Word)
            </h3>
            <form onSubmit={handleDocSubmit}>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleDocChange}
                className="mb-4 w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              />
              <div className="space-y-3">
                {docPreviews.map((name, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 p-3 rounded-lg space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 truncate">
                        {name}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeSelectedDoc(index)}
                        className="text-red-600 hover:text-red-800 transition-colors duration-200"
                      >
                        <FaTimes size={16} />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={docDescriptions[index] || ""}
                      onChange={(e) =>
                        handleDescriptionChange(index, e.target.value)
                      }
                      placeholder="Enter description for this document"
                      className="w-full p-2 border border-gray-300 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      required
                    />
                  </div>
                ))}
              </div>
              <button
                type="submit"
                disabled={isSubmittingDocuments}
                className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:bg-blue-400"
              >
                {isSubmittingDocuments ? <ButtonLoader /> : "Upload Documents"}
              </button>
            </form>
          </div>

          {/* Existing Documents */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Existing Documents
            </h3>
            {documents.length === 0 ? (
              <p className="text-gray-500">No documents uploaded.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="text-left p-3 text-sm font-semibold text-gray-700 border-b border-gray-200 w-1/4">
                        Document Name
                      </th>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700 border-b border-gray-200 w-2/4">
                        Description
                      </th>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700 border-b border-gray-200 w-1/4">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3 text-sm text-gray-600 align-top">
                          <span className="block truncate" title={doc.file.split("/")[1]}>
                            {doc.file.split("/")[1]}
                          </span>
                        </td>
                        <td className="p-3 text-sm text-gray-600 align-top">
                          <span
                            className="block max-h-16 overflow-hidden text-ellipsis"
                            title={doc.description}
                          >
                            {doc.description.length > 100
                              ? `${doc.description.slice(0, 100)}...`
                              : doc.description}
                          </span>
                        </td>
                        <td className="p-3 align-top">
                          <button
                            type="button"
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="text-red-600 hover:text-red-800 transition-colors duration-200"
                            title="Delete document"
                          >
                            <FaTimes size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentResources;