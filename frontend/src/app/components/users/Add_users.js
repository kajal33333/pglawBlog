"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import ButtonLoader from "../ButtonLoader";
import { toast } from "react-toastify";
import { IoMdArrowRoundBack } from "react-icons/io";
import Link from "next/link";

const Add_Addons = ({ type }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const instance = axiosInstance();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    website: "",
    password: "",
    role: "",
    bio: "",
    profilePic: null, // File object ke liye
  });

  const [previewImage, setPreviewImage] = useState(""); // Image preview ke liye
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    { id: "Admin", name: "Admin" },
    { id: "Author", name: "Author" },
    { id: "Editor", name: "Editor" },
  ];

  // Handle Input Change (Text/Select/Textarea)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle File Change (Profile Picture)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, profilePic: file }));
      setPreviewImage(URL.createObjectURL(file)); // Preview dikhane ke liye
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last name is required";
    
    if (type !== "Edit" && !formData.password.trim()) {
      newErrors.password = "Password is required";
    }
    if (formData.password && formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!formData.role) newErrors.role = "Please select a role";

    return newErrors;
  };

  
const getSingleAuthor = async (authorId) => {
  try {
    const response = await instance.get(`/users?id=${authorId}`);

    if (response?.data?.success && response?.data?.user) {
      const data = response.data.user;

      setFormData({
        username: data.username || "",
        email: data.email || "",
        first_name: data.first_name || "",
        last_name: data.last_name || "",
        website: data.website || "",
        password: "",
        role: data.role || "",
        bio: data.bio || "",
        profilePic: null,
      });

      if (data.profilePic) {
        setPreviewImage(data.profilePic);
      } else {
        setPreviewImage("");
      }
    } else {
      toast.error("User data not found");
    }
  } catch (error) {
    console.error("Get user error:", error);
    console.error("Error response:", error?.response?.data);

    toast.error(
      error?.response?.data?.message || "Failed to fetch user"
    );
  }
};


  useEffect(() => {
    if (id) {
      getSingleAuthor(id);
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (type === "View") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.warning("Please fill all required fields");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // FormData ka use karein taaki file backend par ja sake
      const data = new FormData();
      data.append("username", formData.username.trim());
      data.append("email", formData.email.trim());
      data.append("first_name", formData.first_name.trim());
      data.append("last_name", formData.last_name.trim());
      if (formData.website) data.append("website", formData.website.trim());
      data.append("role", formData.role);
      if (formData.bio) data.append("bio", formData.bio.trim());
      
      if (formData.password.trim()) {
        data.append("password", formData.password);
      }

      if (formData.profilePic instanceof File) {
        data.append("profilePic", formData.profilePic);
      }

      let response;
      if (type === "Edit") {
        response = await instance.put(`/users?id=${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        response = await instance.post("/users/register", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      if (response?.data?.success) {
        toast.success(
          response.data.message ||
            (type === "Edit" ? "User updated successfully" : "User created successfully")
        );
        router.push("/admin/users");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <h2 className="text-xl text-[#12344d] font-bold">{type} Users</h2>
          <Link
            href="/admin/users"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
            Back
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {/* Username */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Username</label>
              <input
                disabled={type === "View"}
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter username"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Email</label>
              <input
                disabled={type === "View"}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* First Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">First Name</label>
              <input
                disabled={type === "View"}
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleInputChange}
                placeholder="Enter first name"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
            </div>

            {/* Last Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Last Name</label>
              <input
                disabled={type === "View"}
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleInputChange}
                placeholder="Enter last name"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
            </div>

            {/* Website */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Website</label>
              <input
                disabled={type === "View"}
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://example.com"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>

            {/* Profile Picture File Upload */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Profile Picture</label>
              <input
                disabled={type === "View"}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none p-1.5"
              />
              {previewImage && (
                <div className="mt-2">
                  <img src={previewImage} alt="Preview" className="w-16 h-16 object-cover rounded-full border" />
                </div>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Password</label>
              <input
                disabled={type === "View"}
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder={type === "Edit" ? "Enter new password (optional)" : "Enter password"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Role */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">Role</label>
              <select
                disabled={type === "View"}
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
            </div>

            {/* Bio */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">Bio</label>
              <textarea
                disabled={type === "View"}
                name="bio"
                rows="4"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Write a short bio..."
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          {type !== "View" && (
            <div className="flex justify-end mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[#12344d] rounded-lg hover:bg-[#225a81]"
              >
                {isSubmitting ? <ButtonLoader /> : type === "Edit" ? "Update user" : "Add user"}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Add_Addons;