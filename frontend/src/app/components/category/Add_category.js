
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
  // Category name and slug are completely independent
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "slug"
          ? value
              .toLowerCase()
              .trim()
              .replace(/\s+/g, "-")
              .replace(/[^a-z0-9-]/g, "")
              .replace(/-+/g, "-")
          : value,
    }));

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
      } else {
        toast.error(
          response?.data?.message || "Failed to fetch category details"
        );
      }
    } catch (error) {
      console.error(
        "Failed to fetch category:",
        error?.response?.data || error.message
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch category details"
      );
    }
  };

  useEffect(() => {
    if ((type === "Edit" || type === "View") && id) {
      getSingleCategory(id);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        toast.success(
          response.data.message || "Category saved successfully"
        );

        router.push("/admin/categories");
      } else {
        toast.error(
          response?.data?.message || "Failed to save category"
        );
      }
    } catch (error) {
      console.error(
        "Category submission error:",
        error?.response?.data || error.message
      );

      toast.error(
        error?.response?.data?.message || "Failed to save category"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Common input styles
  const commonInputStyles =
    "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-blue-500 focus:border-blue-500";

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

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">

            {/* Category Name */}
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Category
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                disabled={type === "View"}
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter category name"
                className={`${commonInputStyles} ${
                  errors.name ? "border-red-500" : ""
                }`}
              />

              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Category Slug */}
            <div>
              <label
                htmlFor="slug"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Category Slug
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                disabled={type === "View"}
                type="text"
                name="slug"
                id="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="Enter category slug"
                className={`${commonInputStyles} ${
                  errors.slug ? "border-red-500" : ""
                }`}
              />

              {errors.slug ? (
                <p className="text-red-500 text-xs mt-1">
                  {errors.slug}
                </p>
              ) : (
                <p className="text-gray-400 text-xs mt-1">
                  Only lowercase letters, numbers and hyphens.
                </p>
              )}
            </div>

            {/* Status */}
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

            {/* Description */}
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
            {type !== "View" && (
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center px-5 py-2.5 mt-4 text-sm font-medium text-white rounded-lg focus:outline-none transition duration-300 ${
                  isSubmitting
                    ? "bg-[#225a81]"
                    : "bg-[#12344d] hover:bg-[#225a81]"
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
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_Category;
