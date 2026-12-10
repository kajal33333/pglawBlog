// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { toast } from "react-toastify";
// import { setCookie } from "cookies-next";
// import { useRouter } from "next/navigation";
// import axiosInstance from "@/utils/axiosInstance";
// import { cn } from "@/utils/utils";
// import Image from "next/image";

// export default function LoginForm() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();
//   const instance = axiosInstance();

//   // Determine whether the form should be disabled:
//   const isDisabled = loading || !email || !password;

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   // Basic validation: both fields are required.
//   //   if (!email || !password) {
//   //     return toast.error("Please fill in both fields");
//   //   }

//   //   // Validate email format
//   //   const emailRegex = /^\S+@\S+\.\S+$/;
//   //   if (!emailRegex.test(email)) {
//   //     return toast.error("Please enter a valid email address");
//   //   }

//   //   try {
//   //     setLoading(true);
//   //     const response = await instance.post("/users/login", { email, password });
//   //     if (response?.status === 200) {
//   //       toast.success(response?.data?.message);
//   //       setCookie("token", response?.data?.data?.token);
//   //       setCookie("user", response?.data?.data?.user);
//   //       if (response?.data?.data?.user?.role === "Admin") {
//   //         router.push("/admin");
//   //       }
//   //       if (response?.data?.data?.user?.role === "User") {
//   //         router.push("/");
//   //       }
//   //       if (response?.data?.data?.user?.role === "Agent") {
//   //         router.push("/travel-agents");
//   //       }
//   //     }
//   //   } catch (error) {
//   //     console.log(error);
//   //     toast.error(error?.response?.data?.message);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     if (!email || !password) {
//       return toast.error("Please fill in both fields");
//     }
  
//     const emailRegex = /^\S+@\S+\.\S+$/;
  
//     if (!emailRegex.test(email)) {
//       return toast.error("Please enter a valid email address");
//     }
  
//     try {
//       setLoading(true);
  
//       const response = await instance.post("/users/login", {
//         email,
//         password,
//       });
  
//       // Actual API response directly contains token and user
//       const result = response.data;
  
//       if (result?.success && result?.token && result?.user) {
//         const { token, user } = result;
  
//         toast.success(result.message || "Login successful");
  
//         setCookie("token", token);
//         setCookie("user", JSON.stringify(user));
  
//         if (user.role === "Admin") {
//           router.replace("/admin");
//         } else if (user.role === "User") {
//           router.replace("/");
//         } else if (user.role === "Agent") {
//           router.replace("/travel-agents");
//         } else {
//           toast.error("Unknown user role");
//         }
//       } else {
//         toast.error(result?.message || "Invalid login response");
//       }
//     } catch (error) {
//       console.error(
//         "Login error:",
//         error?.response?.data || error.message
//       );
  
//       toast.error(
//         error?.response?.data?.message || "Login failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <section className="bg-white">
//       <div className="flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
//         {/* <Link
//           href="/login"
//           className="flex items-center mb-6 text-2xl font-semibold text-gray-900"
//         >
//           <Image
//             className="w-52 h-12 mr-2"
//             src="login_logo.svg"
//             alt="logo"
//             width={32}
//             height={32}
//           />
//         </Link> */}
//         <div className="w-full bg-white rounded-lg shadow-lg sm:max-w-md xl:p-0">
//           <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
//             <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
//               Sign in to your account
//             </h1>
//             <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block mb-2 text-sm font-medium text-gray-900"
//                 >
//                   Your email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
//                   placeholder="name@company.com"
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block mb-2 text-sm font-medium text-gray-900"
//                 >
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   id="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
//                   placeholder="••••••••"
//                 />
//               </div>
//               <div className="flex items-center justify-between">
//                 <div></div>
//                 <Link
//                   href="/forgot-password"
//                   className="text-sm font-medium text-primary-600 hover:underline"
//                 >
//                   Forgot password?
//                 </Link>
//               </div>
//               <button
//                 disabled={isDisabled}
//                 type="submit"
//                 className={cn(
//                   "w-full text-white font-medium rounded-lg text-md px-5 py-2.5 text-center focus:ring-4 focus:outline-none focus:ring-primary-300",
//                   isDisabled
//                     ? "bg-[#d8e1f0] cursor-not-allowed"
//                     : "bg-[#12344d] hover:bg-[#225a81]"
//                 )}
//               >
//                 {loading ? (
//                   <div className="flex gap-2 items-center justify-center">
//                     Sign In
//                     <svg
//                       className="animate-spin h-5 w-5 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8v8z"
//                       ></path>
//                     </svg>
//                   </div>
//                 ) : (
//                   "Sign In"
//                 )}
//               </button>
//             </form>
//             {/* Signup Button */}
//             <div className="mt-4 text-center">
//               <p className="text-sm text-gray-500">
//                 Don't have an account?{" "}
//                 <Link href="/signup" className="font-medium text-primary-600 hover:underline">
//                   Sign Up
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import { cn } from "@/utils/utils";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const instance = axiosInstance();

  // Disable the button until both fields are filled
  const isDisabled = loading || !email.trim() || !password;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email.trim() || !password) {
      toast.error("Please fill in both fields");
      return;
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);

      const response = await instance.post("/users/login", {
        email: email.trim(),
        password,
      });

      // API response contains success, token and user
      const result = response?.data;

      if (result?.success && result?.token && result?.user) {
        const { token, user } = result;

        toast.success(result.message || "Login successful");

        // Save authentication cookies
        setCookie("token", token);
        setCookie("user", JSON.stringify(user));

        // Redirect according to user role
        if (user.role === "Admin") {
          router.replace("/admin");
        } else if (user.role === "User") {
          router.replace("/");
        } else if (user.role === "Agent") {
          router.replace("/travel-agents");
        } else {
          toast.error("Unknown user role");
        }
      } else {
        toast.error(result?.message || "Invalid login response");
      }
    } catch (error) {
      console.error(
        "Login error:",
        error?.response?.data || error?.message
      );

      toast.error(
        error?.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100svh-3rem)] w-full max-w-md items-center justify-center sm:min-h-[calc(100svh-5rem)]">
        <div className="w-full rounded-xl bg-white shadow-lg sm:rounded-2xl">
          <div className="space-y-5 p-5 sm:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 sm:text-2xl">
              Sign in to your account
            </h1>

            <form
              className="space-y-5 sm:space-y-6"
              onSubmit={handleSubmit}
            >
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  Your email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 p-3 text-base text-gray-900 outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-200"
                  placeholder="name@company.com"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 p-3 text-base text-gray-900 outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-200"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Sign In Button */}
              <button
                disabled={isDisabled}
                type="submit"
                className={cn(
                  "flex min-h-12 w-full items-center justify-center rounded-lg px-5 py-3 text-center text-base font-medium text-white outline-none transition focus:ring-4 focus:ring-primary-300",
                  isDisabled
                    ? "cursor-not-allowed bg-[#d8e1f0]"
                    : "bg-[#12344d] hover:bg-[#225a81]"
                )}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    Signing In

                    <svg
                      className="h-5 w-5 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Signup Link */}
            <div className="pt-1 text-center">
              <p className="text-sm leading-6 text-gray-500">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="font-medium text-primary-600 hover:underline"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
