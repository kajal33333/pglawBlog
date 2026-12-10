
"use client";

import { deleteCookie, getCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { FaPowerOff } from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  const user = hasCookie("user")
    ? JSON.parse(getCookie("user"))
    : null;

  const cookieArray = [
    "users_CurrentPage",
    "users_Limit",
    "roles_CurrentPage",
    "roles_Limit",
  ];

  const logout = () => {
    cookieArray.forEach((element) => deleteCookie(element));

    deleteCookie("user");
    deleteCookie("token");
    deleteCookie("permissions");

    setDropdownOpen(false);
    router.replace("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-[#12344d] text-white border-gray-200">
      <div className="w-full px-3 sm:px-4 lg:px-5 py-3">
        <div className="flex w-full items-center justify-between">

          {/* Logo and Sidebar Toggle */}
          <div className="flex min-w-0 items-center gap-2">

            {/* Mobile Toggle */}
            <button
              onClick={toggleSidebar}
              type="button"
              className="inline-flex shrink-0 items-center justify-center p-2 text-white rounded-lg sm:hidden hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Open sidebar"
            >
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  clipRule="evenodd"
                  fillRule="evenodd"
                  d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                />
              </svg>
            </button>

            {/* Logo */}
            <Image
              src="/denva.png"
              alt="Denva Logo"
              width={170}
              height={170}
              className="h-7 w-auto sm:h-9 me-2 object-contain"
              priority
            />
          </div>

          {/* User Dropdown */}
          <div className="relative shrink-0">

            {/* Profile Button */}
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              type="button"
              aria-label="User menu"
              aria-expanded={dropdownOpen}
              className="flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Image
                src="/assets/images/avatar.png"
                alt="User Avatar"
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover"
              />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 z-50 bg-white divide-y divide-gray-200 rounded-lg shadow-lg w-64 sm:w-72 max-w-[calc(100vw-24px)] overflow-hidden">

                {/* User Details */}
                <div className="px-4 py-3 text-sm text-gray-900">
                  <div className="font-semibold truncate">
                    {user?.first_name || "User"}
                  </div>

                  <div className="font-medium text-gray-500 truncate">
                    {user?.email || ""}
                  </div>
                </div>

                {/* Logout */}
                <ul className="py-2 text-sm">
                  <li>
                    <button
                      onClick={logout}
                      className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors"
                    >
                      <FaPowerOff className="text-base shrink-0" />
                      <span className="font-medium">Logout</span>
                    </button>
                  </li>
                </ul>

              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
