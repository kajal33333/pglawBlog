"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import ButtonLoader from "../ButtonLoader";
import { toast } from "react-toastify";
import { IoMdArrowRoundBack } from "react-icons/io";

const UpdateContactUs = ({ type }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const instance = axiosInstance();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Basic validations for required fields and phone number format
  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.email.trim())
      newErrors.email = "Email address is required";
    if (!formData.message.trim())
      newErrors.message = "Message is required";
    if (formData.phoneNumber && !/^\d{10}$/.test(formData.phoneNumber))
      newErrors.phoneNumber = "Phone number must be exactly 10 digits";
    return newErrors;
  };

  // Handle input changes for the form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Fetch an existing Contact Us submission by id
  const getContactUs = async (id) => {
    try {
      const response = await instance.get(`/contactUs?id=${id}`);
      if (response?.data?.success) {
        const data = response.data.data;
        setFormData({
          firstName: data.firstName,
          lastName: data.lastName || "",
          email: data.email,
          phoneNumber: data.phoneNumber || "",
          message: data.message,
        });
      }
    } catch (error) {
      console.log("Error fetching contact submission:", error);
    }
  };

  useEffect(() => {
    if (id) {
      getContactUs(id);
    }
  }, [id]);

  // Handle form submission to update the submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      const response = await instance.put(
        `/contactUs?id=${id}`,
        formData
      );
      if (response?.data?.success) {
        toast.success(response.data.message);
        router.push("/admin/contact-us-list");
      }
    } catch (error) {
      console.log("Error updating contact submission:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header Section */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">
            {type === "View"
              ? "View Contact Submission"
              : "Update Contact Submission"}
          </h2>
          <Link
            href="/admin/contact-us-list"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {/* First Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="firstName"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Enter first name"
                disabled={type === "View"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>
            {/* Last Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="lastName"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Enter last name"
                disabled={type === "View"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>
            {/* Email */}
            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
                disabled={type === "View"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>
            {/* Phone Number */}
            <div className="sm:col-span-2">
              <label
                htmlFor="phoneNumber"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                disabled={type === "View"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
              )}
            </div>
            {/* Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Enter your message"
                disabled={type === "View"}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message}</p>
              )}
            </div>
          </div>
          {/* Only show submit button if not in view mode */}
          {type !== "View" && (
            <div className="flex justify-end mt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center px-5 py-2.5 mt-4 text-sm font-medium text-white rounded-lg focus:outline-none transition duration-300 ${
                  isSubmitting ? "bg-[#225a81]" : "bg-[#12344d]"
                }`}
              >
                {isSubmitting ? <ButtonLoader /> : "Update Submission"}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default UpdateContactUs;
