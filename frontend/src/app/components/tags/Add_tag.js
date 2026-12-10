

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { toast } from "react-toastify";

const Add_Tags = ({ type = "Add" }) => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate slug
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  // Handle name change
  const handleNameChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      name: value,
      slug: generateSlug(value),
    }));

    if (errors.name) {
      setErrors((prev) => ({
        ...prev,
        name: "",
      }));
    }
  };

  // Handle other inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    // Slug only lowercase letters, numbers and hyphens
    if (name === "slug") {
      updatedValue = value
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Tag name is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    return newErrors;
  };

  // Submit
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
      // UI only for now
      console.log("Tag Data:", formData);

      await new Promise((resolve) =>
        setTimeout(resolve, 500)
      );

      toast.success(
        type === "Edit"
          ? "Tag updated successfully"
          : "Tag created successfully"
      );

      router.push("/admin/tags");
    } catch (error) {
      console.log("Tag error:", error);
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14 bg-white">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b pb-3 mb-6">

          <div>
            <h2 className="text-xl text-[#12344d] font-bold">
              {type === "Edit"
                ? "Edit Tag"
                : type === "View"
                ? "View Tag"
                : "Add Tag"}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Create and manage blog tags
            </p>
          </div>

          <Link
            href="/admin/tags"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
          </Link>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* LEFT */}
            <div className="lg:col-span-2">

              <div className="border rounded-lg bg-white">

                {/* SECTION HEADER */}
                <div className="px-5 py-4 border-b bg-gray-50">
                  <h3 className="text-base font-semibold text-[#12344d]">
                    Tag Information
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Add the basic information for this tag.
                  </p>
                </div>

                <div className="p-5 space-y-5">

                  {/* TAG NAME */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Tag Name
                      <span className="text-red-500 ml-1">
                        *
                      </span>
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleNameChange}
                      placeholder="Enter tag name"
                      className={`bg-gray-50 border text-gray-900 text-sm rounded-lg block w-full p-2.5 ${
                        errors.name
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                

                 

                </div>
              </div>

            </div>

           
          </div>

          {/* FOOTER */}
          <div className="flex justify-end mt-6 pt-5 border-t">

            <Link
              href="/admin/tags"
              className="mr-3 px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </Link>

            {type !== "View" && (
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-5 py-2.5 text-sm font-medium text-white rounded-lg transition duration-300 ${
                  isSubmitting
                    ? "bg-[#225a81]"
                    : "bg-[#12344d] hover:bg-[#225a81]"
                }`}
              >
                {isSubmitting
                  ? "Saving..."
                  : type === "Edit"
                  ? "Update Tag"
                  : "Add Tag"}
              </button>
            )}

          </div>

        </form>
      </div>
    </div>
  );
};

export default Add_Tags;