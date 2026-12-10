
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import axiosInstance from "@/utils/axiosInstance";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FiUpload, FiX } from "react-icons/fi";
import { toast } from "react-toastify";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
});

const Add_author = ({ type: propType = "Add" }) => {
  const router = useRouter();
  const instance = axiosInstance();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");
  const type = searchParams.get("type") || propType;

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    designation: "",
    bio: "",
    email: "",
    user_url: "",
    instagram: "",
    facebook: "",
    linkedin: "",
    status: "Active",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /*
   * General input change
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  /*
   * Author name change
   * Name and slug are independent.
   */
  const handleNameChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      name: value,
    }));

    if (errors.name) {
      setErrors((prev) => ({
        ...prev,
        name: "",
      }));
    }
  };

  /*
   * Slug change
   * Manually entered slug.
   */
  const handleSlugChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      slug: value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
        .replace(/-+/g, "-"),
    }));

    if (errors.slug) {
      setErrors((prev) => ({
        ...prev,
        slug: "",
      }));
    }
  };

  /*
   * Bio editor
   */
  const handleBioChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      bio: value || "",
    }));

    if (errors.bio) {
      setErrors((prev) => ({
        ...prev,
        bio: "",
      }));
    }
  };

  /*
   * Image upload
   */
  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        profileImage: "Please select a valid image file",
      }));

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        profileImage: "Image size should not exceed 5MB",
      }));

      return;
    }

    setProfileImage(file);
    setProfilePreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      profileImage: "",
    }));
  };

  /*
   * Remove image
   */
  const handleImageRemove = () => {
    setProfileImage(null);
    setProfilePreview(null);
  };

  /*
   * Validation
   */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Author name is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    return newErrors;
  };

  /*
   * Fetch author details for Edit / View
   */
  useEffect(() => {
    if (!id || (type !== "Edit" && type !== "View")) {
      return;
    }

    const fetchAuthorDetails = async () => {
      try {
        const response = await instance.get("/authors?getAll=true");

        if (!response?.data?.success) {
          toast.error("Failed to fetch author details");
          return;
        }

        const result = response.data.data;

        const author = Array.isArray(result)
          ? result.find((item) => String(item.id) === String(id))
          : String(result?.id) === String(id)
          ? result
          : null;

        if (!author) {
          toast.error("Author not found");
          return;
        }

        setFormData({
          name: author.name || "",
          slug: author.slug || "",
          designation: author.designation || "",
          bio: (author.bio || "").replace(/&amp;/g, "&"),
          email: author.email || "",
          user_url: author.user_url || "",
          instagram: author.instagram || "",
          facebook: author.facebook || "",
          linkedin: author.linkedin || "",
          status: author.status || "Active",
        });

        setProfilePreview(author.profile_image || null);
      } catch (error) {
        console.error(
          "Fetch author error:",
          error.response?.data || error.message
        );

        toast.error(
          error.response?.data?.message ||
            "Unable to load author details"
        );
      }
    };

    fetchAuthorDetails();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, type]);

  /*
   * Submit
   */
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
      const data = new FormData();

      data.append("name", formData.name);
      data.append("slug", formData.slug);
      data.append("designation", formData.designation);
      data.append("bio", formData.bio);
      data.append("email", formData.email);
      data.append("user_url", formData.user_url);
      data.append("instagram", formData.instagram);
      data.append("facebook", formData.facebook);
      data.append("linkedin", formData.linkedin);
      data.append("status", formData.status);

      if (profileImage) {
        data.append("profile_image", profileImage);
      }

      let response;

      if (type === "Edit" && id) {
        response = await instance.put(`/authors?id=${id}`, data);
      } else {
        response = await instance.post("/authors", data);
      }

      toast.success(
        type === "Edit"
          ? "Author updated successfully"
          : "Author created successfully"
      );

      router.push("/admin/authors");
    } catch (error) {
      console.error(
        "Submission error:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * Cleanup only blob preview URLs
   */
  useEffect(() => {
    return () => {
      if (profilePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(profilePreview);
      }
    };
  }, [profilePreview]);

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14 bg-white">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <div>
            <h2 className="text-xl text-[#12344d] font-bold">
              {type === "Edit"
                ? "Edit Author"
                : type === "View"
                ? "View Author"
                : "Add Author"}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage author information for your travel blog
            </p>
          </div>

          <Link
            href="/admin/authors"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
          </Link>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* LEFT SIDE */}
            <div className="lg:col-span-2 space-y-6">

              {/* BASIC INFORMATION */}
              <div className="border rounded-lg bg-white">
                <div className="px-5 py-4 border-b bg-gray-50">
                  <h3 className="text-base font-semibold text-[#12344d]">
                    Basic Information
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Add the author's basic profile information.
                  </p>
                </div>

                <div className="p-5 space-y-5">

                  {/* NAME */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Author Name
                      <span className="text-red-500 ml-1">*</span>
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleNameChange}
                      placeholder="Enter author name"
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

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Email Address
                    </label>

                    <input
                      disabled={type === "View"}
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter author email address"
                      className={`bg-gray-50 border text-gray-900 text-sm rounded-lg block w-full p-2.5 ${
                        errors.email
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* SLUG */}
                  <div>
                    <label
                      htmlFor="slug"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Slug
                      <span className="text-red-500 ml-1">*</span>
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="slug"
                      id="slug"
                      value={formData.slug}
                      onChange={handleSlugChange}
                      placeholder="author-name"
                      className={`bg-gray-50 border text-gray-900 text-sm rounded-lg block w-full p-2.5 ${
                        errors.slug
                          ? "border-red-500"
                          : "border-gray-300"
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

                  {/* DESIGNATION */}
                  <div>
                    <label
                      htmlFor="designation"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Designation / Role
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="designation"
                      id="designation"
                      value={formData.designation}
                      onChange={handleInputChange}
                      placeholder="e.g. Travel Writer / Photographer"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                    />
                  </div>

                  {/* BIO */}
                  <div>
                    <label
                      htmlFor="bio"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Author Bio
                    </label>

                    <div data-color-mode="light">
                      <MDEditor
                        value={formData.bio}
                        onChange={handleBioChange}
                        preview="edit"
                        height={300}
                        textareaProps={{
                          placeholder:
                            "Write a short biography about the author...",
                          disabled: type === "View",
                        }}
                      />
                    </div>

                    {errors.bio && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="border rounded-lg bg-white">
                <div className="px-5 py-4 border-b bg-gray-50">
                  <h3 className="text-base font-semibold text-[#12344d]">
                    Social Links
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Add the author's social media profiles.
                  </p>
                </div>

                <div className="p-5 space-y-5">

                  {/* INSTAGRAM */}
                  <div>
                    <label
                      htmlFor="instagram"
                      className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-900"
                    >
                      <FaInstagram className="text-pink-600" />
                      Instagram
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="instagram"
                      id="instagram"
                      value={formData.instagram}
                      onChange={handleInputChange}
                      placeholder="https://instagram.com/username"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                    />
                  </div>

                  {/* FACEBOOK */}
                  <div>
                    <label
                      htmlFor="facebook"
                      className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-900"
                    >
                      <FaFacebook className="text-blue-600" />
                      Facebook
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="facebook"
                      id="facebook"
                      value={formData.facebook}
                      onChange={handleInputChange}
                      placeholder="https://facebook.com/username"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                    />
                  </div>

                  {/* LINKEDIN */}
                  <div>
                    <label
                      htmlFor="linkedin"
                      className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-900"
                    >
                      <FaLinkedin className="text-blue-700" />
                      LinkedIn
                    </label>

                    <input
                      disabled={type === "View"}
                      type="text"
                      name="linkedin"
                      id="linkedin"
                      value={formData.linkedin}
                      onChange={handleInputChange}
                      placeholder="https://linkedin.com/in/username"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">

              {/* PROFILE IMAGE */}
              <div className="border rounded-lg bg-white">
                <div className="px-5 py-4 border-b bg-gray-50">
                  <h3 className="text-base font-semibold text-[#12344d]">
                    Profile Image
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Recommended square image.
                  </p>
                </div>

                <div className="p-5">
                  <div className="relative flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-5 min-h-[260px]">

                    {profilePreview ? (
                      <>
                        <img
                          src={profilePreview}
                          alt="Author Preview"
                          className="w-48 h-48 object-cover rounded-full border"
                        />

                        {type !== "View" && (
                          <button
                            type="button"
                            onClick={handleImageRemove}
                            className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700"
                          >
                            <FiX />
                          </button>
                        )}

                        {type !== "View" && (
                          <label
                            htmlFor="profile_image"
                            className="mt-4 cursor-pointer bg-[#12344d] text-white text-sm px-4 py-2 rounded hover:bg-[#225a81]"
                          >
                            Change Image

                            <input
                              id="profile_image"
                              type="file"
                              name="profile_image"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleImageChange}
                              className="hidden"
                            />
                          </label>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                          <FiUpload className="text-xl text-gray-500" />
                        </div>

                        <p className="text-sm font-medium text-gray-700">
                          Upload Profile Image
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          JPG, PNG or WEBP
                        </p>

                        <p className="text-xs text-gray-400">
                          Maximum size 5MB
                        </p>

                        {type !== "View" && (
                          <label
                            htmlFor="profile_image"
                            className="mt-4 cursor-pointer bg-[#12344d] text-white text-sm px-4 py-2 rounded hover:bg-[#225a81]"
                          >
                            Choose Image

                            <input
                              id="profile_image"
                              type="file"
                              name="profile_image"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleImageChange}
                              className="hidden"
                            />
                          </label>
                        )}
                      </>
                    )}
                  </div>

                  {errors.profileImage && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.profileImage}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="flex justify-end mt-6 pt-5 border-t">
            <Link
              href="/admin/authors"
              className="mr-3 px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </Link>

            {type !== "View" && (
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center px-5 py-2.5 text-sm font-medium text-white rounded-lg transition duration-300 ${
                  isSubmitting
                    ? "bg-[#225a81]"
                    : "bg-[#12344d] hover:bg-[#225a81]"
                }`}
              >
                {isSubmitting
                  ? "Saving..."
                  : type === "Edit"
                  ? "Update Author"
                  : "Add Author"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_author;
