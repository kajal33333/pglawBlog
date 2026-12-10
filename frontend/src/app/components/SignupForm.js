"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import ReCAPTCHA from "react-google-recaptcha";
import { cn } from "@/utils/utils";

export default function SignupForm() {
  const router = useRouter();
  const instance = axiosInstance();
  const recaptchaRef = useRef(null);
  const YOUR_SITE_KEY = "6Leg-gwrAAAAADA5RMgQ2q-1begc5M7j4KNc_f7a";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    organization: "",
    contact: "",
    country: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "User",
  });
  const [captchaToken, setCaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState([]);

  const fetchCountries = async () => {
    try {
      const { data } = await instance.get("/countries");
      if (data?.success) {
        setCountries(data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // For the contact field, allow only digits and limit to 10 characters.
  const handleContactChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    if (digitsOnly.length <= 10) {
      setFormData((prev) => ({ ...prev, contact: digitsOnly }));
    }
  };

  const handleCaptchaChange = (value) => {
    setCaptchaToken(value);
  };

  const isDisabled =
    loading ||
    !formData.organization ||
    !formData.contact ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword ||
    !captchaToken;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validations
    if (
      !formData.organization ||
      !formData.contact ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return toast.error("Please fill in all required fields");
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(formData.email)) {
      return toast.error("Please enter a valid email address");
    }

    // Password match check
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    // Mobile number should be exactly 10 digits.
    if (!/^\d{10}$/.test(formData.contact)) {
      return toast.error("Mobile number must be exactly 10 digits");
    }

    // Check captcha token
    if (!captchaToken) {
      return toast.error("Please verify that you are not a robot");
    }

    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      organization: formData.organization,
      contact: formData.contact,
      country: formData.country,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      captcha: captchaToken,
    };

    try {
      setLoading(true);
      const response = await instance.post("/users/register", payload);
      if (response?.status === 200) {
        toast.success(response?.data?.message || "Registration successful");
        router.push("/login");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Registration failed");
      // Optionally reset captcha on error
      setCaptchaToken(null);
      recaptchaRef.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white">
      <div className="flex flex-col items-center justify-center py-8 mx-auto lg:py-0">
        <div className="w-full bg-white rounded-lg shadow-lg sm:max-w-md xl:p-0">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
              Create an Account
            </h1>
            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
              {/* First Name */}
              <div>
                <label
                  htmlFor="firstName"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Last Name */}
              <div>
                <label
                  htmlFor="lastName"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Organization */}
              <div>
                <label
                  htmlFor="organization"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Name of your Organization *
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Organization Name"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Contact */}
              <div>
                <label
                  htmlFor="contact"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Contact *
                </label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleContactChange}
                  placeholder="10-digit Mobile Number"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Country */}
              <div>
                <label
                  htmlFor="country"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Country
                </label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                >
                  <option value="">Select Country</option>
                  {countries?.map((item, index) => (
                    <option key={index} value={`${item?.id}`}>
                      {item?.name}
                    </option>
                  ))}
                </select>
              </div>
              {/* User Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  User Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* User Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Password *
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Confirm Password *
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                />
              </div>
              {/* Role Dropdown */}
              <div>
                <label
                  htmlFor="role"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                >
                  <option value="User">User</option>
                  <option value="Agent">Agent</option>
                </select>
              </div>
              {/* Google reCAPTCHA */}
              <div className="flex items-center justify-center">
                <ReCAPTCHA
                  sitekey={YOUR_SITE_KEY}
                  onChange={handleCaptchaChange}
                  ref={recaptchaRef}
                />
              </div>
              {/* Submit Button */}
              <button
                type="submit"
                disabled={isDisabled}
                className={cn(
                  "w-full text-white font-medium rounded-lg text-md px-5 py-2.5 text-center focus:ring-4 focus:outline-none",
                  isDisabled
                    ? "bg-[#d8e1f0] cursor-not-allowed"
                    : "bg-[#12344d] hover:bg-[#225a81]"
                )}
              >
                {loading ? (
                  <div className="flex gap-2 items-center justify-center">
                    Creating Account
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      ></path>
                    </svg>
                  </div>
                ) : (
                  "Sign Up"
                )}
              </button>
              <p className="text-sm font-light text-gray-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-medium text-primary-600 hover:underline"
                >
                  Login here
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
