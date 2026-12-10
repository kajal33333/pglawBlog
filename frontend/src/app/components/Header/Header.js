



"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ImCross } from "react-icons/im";
import { TiThMenu } from "react-icons/ti";
import { FaUser } from "react-icons/fa";
import Link from "next/link";
import axiosInstance from "@/utils/axiosInstance";
import { usePathname, useRouter } from "next/navigation";
import { deleteCookie, getCookie } from "cookies-next";
import Script from "next/script";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const instance = axiosInstance();

  const [languages] = useState([
    { code: "en", label: "English", flag: "/images/icons/en.svg" },
    { code: "fr", label: "French", flag: "/images/icons/fr.svg" },
    { code: "es", label: "Spanish", flag: "/images/icons/es.svg" },
  ]);

  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [langOpen, setLangOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const [travelInterests, setTravelInterests] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [classicJourneys, setClassicJourneys] = useState([]);
  const [isGoogleReady, setIsGoogleReady] = useState(false);

  const [selectedLang, setSelectedLang] = useState({
    label: "English",
    flag: "/images/icons/en.svg",
    code: "en",
  });

  // Safely read the user cookie.
  // This avoids JSON.parse("undefined") and invalid-cookie crashes.
  const readUserCookie = useCallback(() => {
    try {
      const cookieValue = getCookie("user");

      if (
        cookieValue == null ||
        cookieValue === "" ||
        cookieValue === "undefined" ||
        cookieValue === "null"
      ) {
        setUser(null);
        return;
      }

      const parsedUser =
        typeof cookieValue === "string"
          ? JSON.parse(cookieValue)
          : cookieValue;

      if (
        parsedUser &&
        typeof parsedUser === "object" &&
        !Array.isArray(parsedUser)
      ) {
        setUser(parsedUser);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Unable to parse user cookie:", error);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    readUserCookie();
  }, [readUserCookie, pathname]);

  const capitalizeEveryFirstWord = (str) => {
    if (!str) return "";

    return String(str)
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const toggleLang = () => setLangOpen((prev) => !prev);
  const toggleAccount = () => setAccOpen((prev) => !prev);

  const toggleSubMenu = (index) => {
    setActiveMenu((prev) => (prev === index ? null : index));
    setActiveSubMenu(null);
  };

  const toggleNestedSubMenu = (key) => {
    setActiveSubMenu((prev) => (prev === key ? null : key));
  };

  const handleLogout = () => {
    deleteCookie("user", { path: "/" });
    deleteCookie("token", { path: "/" });

    setUser(null);
    setAccOpen(false);
    setIsOpen(false);

    router.push("/");
  };

  const handleLanguageChange = (lang) => {
    setSelectedLang(lang);
    setLangOpen(false);

    const googleSelect = document.querySelector(".goog-te-combo");

    if (googleSelect) {
      googleSelect.value = lang.code;
      googleSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  // Fetch navigation data.
  useEffect(() => {
    let isMounted = true;

    const fetchOptions = async () => {
      try {
        const [
          travelByInterestResponse,
          destinationsResponse,
          classicJourneyResponse,
        ] = await Promise.all([
          instance.get("/travelByInterests/menu"),
          instance.get("/destinations/menu"),
          instance.get("/itinerary/classic_menu"),
        ]);

        if (!isMounted) return;

        setTravelInterests(
          Array.isArray(travelByInterestResponse?.data?.data)
            ? travelByInterestResponse.data.data
            : []
        );

        setDestinations(
          Array.isArray(destinationsResponse?.data?.data)
            ? destinationsResponse.data.data
            : []
        );

        setClassicJourneys(
          Array.isArray(classicJourneyResponse?.data?.data)
            ? classicJourneyResponse.data.data
            : []
        );
      } catch (error) {
        console.error("Error fetching header menu options:", error);
      }
    };

    fetchOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  // Google Translate initialization.
  const initGoogleTranslate = useCallback(() => {
    if (
      !window.google?.translate?.TranslateElement ||
      !window.google.translate.TranslateElement.InlineLayout
    ) {
      return;
    }

    const container = document.getElementById("google_translate_element");

    // Avoid initializing the widget multiple times.
    if (!container || container.dataset.initialized === "true") {
      return;
    }

    try {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,es,fr,de,it,hi",
          layout:
            window.google.translate.TranslateElement.InlineLayout.HORIZONTAL,
          autoDisplay: true,
        },
        "google_translate_element"
      );

      container.dataset.initialized = "true";
      setIsGoogleReady(true);
    } catch (error) {
      console.error("Google Translate initialization failed:", error);
    }
  }, []);

  useEffect(() => {
    window.googleTranslateElementInit = initGoogleTranslate;

    if (
      window.google?.translate?.TranslateElement?.InlineLayout
    ) {
      initGoogleTranslate();
    }

    return () => {
      delete window.googleTranslateElementInit;
    };
  }, [initGoogleTranslate]);

 

  const isActive = (link) => pathname === link;

  return (
    <header className="relative w-full banner inner-banner">
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
        onLoad={() => {
          if (window.googleTranslateElementInit) {
            window.googleTranslateElementInit();
          }
        }}
        onError={() => {
          console.error("Error loading Google Translate script.");
        }}
      />

      <div
        id="google_translate_element"
        style={{ display: "none" }}
      />

      <div className="w-full text-white flex flex-col items-center  fixed top-0 z-50 right-0 left-0">
        {/* Top bar */}
        <div className="gt_selected w-full flex justify-center md:justify-end items-center gap-4  pt-3 px-5">
          {/* Account / Login */}
          <div className="desktop-hidden relative">
            {/* <button
              type="button"
              onClick={toggleAccount}
              className="top-lang flex items-center gap-2 w-28 bg-[#F4AE00] px-2 py-1 border-none outline-none"
              aria-label="Account menu"
            >
              <FaUser color="white" size={14} />
              {user ? "Logout" : "Login"}
            </button> */}

            {accOpen && (
              <div className="absolute mt-2 bg-white rounded-md shadow-lg w-40 z-[70]">
                {!user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAccOpen(false);
                      router.push("/login");
                    }}
                    className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-black"
                  >
                    Login
                  </button>
                ) : (
                  <>
                    {user.role === "Agent" && (
                      <button
                        type="button"
                        onClick={() => {
                          setAccOpen(false);
                          router.push("/travel-agents");
                        }}
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-black"
                      >
                        Browse Resources
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-black"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Language dropdown */}
          
        </div>

        {/* Main navbar */}
        <div className="w-full  flex justify-between items-center gap-9 pt-4 lg:pt-0 pb-3 px-5 sticky top-0 z-50">
          {/* Logo */}
          

          {/* Mobile menu toggle */}
        

          {/* Desktop navigation */}
        

          {/* Mobile navigation overlay */}
         
        </div>

        {/* Mobile menu */}
       
      </div>
    </header>
  );
}
