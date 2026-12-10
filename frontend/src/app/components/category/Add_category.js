"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import ButtonLoader from "../ButtonLoader";
import { IoMdArrowRoundBack } from "react-icons/io";
import { toast } from "react-toastify";

const Add_Category = ({ type }) => {
  const instance = axiosInstance();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  const generateSlug = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    return newErrors;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      setFormData((prev) => ({
        ...prev,
        name: value,
        slug: isSlugManuallyEdited ? prev.slug : generateSlug(value),
      }));
    } else if (name === "slug") {
      setIsSlugManuallyEdited(true);
      setFormData((prev) => ({
        ...prev,
        slug: generateSlug(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Fetch category for Edit / View
  const getSingleCategory = async (categoryId) => {
    try {
      const response = await instance.get(`/categories/${categoryId}`);

      if (response?.data?.success) {
        const data = response.data.data;

        setFormData({
          name: data.name || "",
          slug: data.slug || "",
          description: data.description || "",
          status: data.status || "Active",
        });

        setIsSlugManuallyEdited(true);
      }
    } catch (error) {
      console.error("Failed to fetch category:", error);
      toast.error("Failed to fetch category details");
    }
  };

  useEffect(() => {
    if ((type === "Edit" || type === "View") && id) {
      getSingleCategory(id);
    }
  }, [id, type]);

  // Create / Update category
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.warning("Please fill all required fields");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        status: formData.status,
      };

      let response;

      if (type === "Edit" && id) {
        response = await instance.put(`/categories/${id}`, payload);
      } else if (type === "Add") {
        response = await instance.post("/categories", payload);
      } else {
        return;
      }

      if (response?.data?.success) {
        toast.success(response.data.message || "Category saved successfully");
        router.push("/admin/categories");
      } else {
        toast.error(response?.data?.message || "Failed to save category");
      }
    } catch (error) {
      console.error("Category submission error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to save category"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Shared common style for inputs, select, and textarea to keep them consistent
  const commonInputStyles = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-blue-500 focus:border-blue-500";

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header Section */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            {type} Category
          </h2>

          <Link
            href="/admin/categories"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {/* Name Input */}
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Category
              </label>

              <input
                disabled={type === "View"}
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter name"
                className={commonInputStyles}
              />

              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Slug Input */}
            <div>
              <label
                htmlFor="slug"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Category Slug
              </label>

              <input
                disabled={type === "View"}
                type="text"
                name="slug"
                id="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="Enter category slug"
                className={commonInputStyles}
              />

              {errors.slug && (
                <p className="text-red-500 text-xs mt-1">{errors.slug}</p>
              )}
            </div>

            {/* Status Input */}
            <div>
              <label
                htmlFor="status"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Status
              </label>

              <select
                disabled={type === "View"}
                name="status"
                id="status"
                value={formData.status}
                onChange={handleInputChange}
                className={commonInputStyles}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Description Input */}
            <div>
              <label
                htmlFor="description"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Description
              </label>

              <textarea
                disabled={type === "View"}
                name="description"
                id="description"
                rows={1}
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter category description"
                className={`${commonInputStyles} resize-y`}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-3">
            <button
              type="submit"
              disabled={isSubmitting || type === "View"}
              className={`inline-flex items-center px-5 py-2.5 mt-4 text-sm font-medium text-white rounded-lg focus:outline-none transition duration-300 ${
                isSubmitting || type === "View"
                  ? "bg-[#225a81]"
                  : "bg-[#12344d]"
              }`}
            >
              {isSubmitting ? (
                <ButtonLoader />
              ) : type === "Edit" ? (
                "Update Category"
              ) : (
                "Add Category"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_Category;