"use client";
import axiosInstance from "@/utils/axiosInstance";
import { cn } from "@/utils/utils";
import { deleteCookie } from "cookies-next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { Icons } from "./Icons";
import { sidebarArray } from "../../utils/SidebarArray";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const [sidebar] = useState([]); // sidebar state remains for potential future use
  const pathname = usePathname();
  const instance = axiosInstance();

  const cookieArray = [
    "users_CurrentPage",
    "users_Limit",
    "roles_CurrentPage",
    "roles_Limit",
  ];

  // Mapping for normalized routes: key is the normalized route,
  // value is an array of segments that should map to that route.
  const routeMapping = {
    "/admin/seasons": ["/admin/seasons", "/add-season", "/edit-season"],
    "/admin/type-of-holiday": [
      "/admin/type-of-holiday",
      "/add-holiday",
      "/edit-holiday",
    ],
    "/admin/destinations": [
      "/admin/destinations",
      "/add-destination",
      "/edit-destination",
    ],
    "/admin/travel-by-interest": [
      "/admin/travel-by-interest",
      "/add-travel",
      "/edit-travel",
    ],
    "/admin/hotels": ["/admin/hotels", "/add-hotel", "/edit-hotel"],
    "/admin/itineraries": [
      "/admin/itineraries",
      "/add-itinerary",
      "/edit-itinerary",
    ],
    "/admin/contact-us-list": [
      "/admin/contact-us-list",
      "/view-contact-us",
      "/edit-contact-us",
    ],
    "/admin/customized-itineraries": [
      "/admin/customized-itineraries",
      "/view-customized-Itinerary",
      "/edit-customized-Itinerary",
    ],
    "/admin/requested-itineraries": [
      "/admin/requested-itineraries",
      "/view-requested-itinerary",
      "/edit-requested-itinerary",
    ],
    "/admin/addons": [
      "/admin/addons",
      "/admin/add-addons",
      "/admin/edit-addons",
    ],
  };

  const checkUrl = (pathname) => {
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = "/" + (segments[segments.length - 1] || "");

    // Iterate over the mapping. If the last segment (or original full route)
    // is found within any value array, return the normalized key.
    for (const [normalizedRoute, segmentsArray] of Object.entries(
      routeMapping
    )) {
      if (
        segmentsArray.includes(lastSegment) ||
        segmentsArray.includes(pathname)
      ) {
        return normalizedRoute;
      }
    }

    return pathname;
  };

  const closeSidebarAndOther = () => {
    closeSidebar();
    cookieArray.forEach((cookie) => deleteCookie(cookie));
  };

  const splitFuntion = (link) => {
    return link.split("?")[0]
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-40 w-52 h-screen pt-20 transition-transform bg-[#12344d] border-r border-gray-200 
      ${isOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0`}
      aria-label="Sidebar"
    >
      <div className="h-full px-3 pb-4 overflow-y-auto bg-[#12344d]">
        <ul className="space-y-2 font-medium">
          {sidebarArray.map((item, index) => {
            const IconComponent =
              Icons[item.icon_path?.replace(".svg", "")] || Icons.home;
            return (
              <li key={index}>
                <Link
                  href={item?.link}
                  onClick={closeSidebarAndOther}
                  className={cn(
                    "flex items-center p-2 text-white rounded-lg hover:bg-white hover:text-[#12344d] group",
                    checkUrl(splitFuntion(pathname)) ===
                      splitFuntion(item?.link) && "bg-white text-[#12344d]"
                  )}
                >
                  <IconComponent
                    className={cn(
                      "w-5 h-5 transition duration-75 group-hover:text-[#12344d]",
                      checkUrl(pathname) === item?.link.split("?")[0] &&
                        "text-[#12344d]"
                    )}
                  />
                  <span className="ms-3">{item?.menu_name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
