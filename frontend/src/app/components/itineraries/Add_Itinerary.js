"use client";
import React, { useEffect, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import ButtonLoader from "../ButtonLoader";
import { Fileurl } from "@/utils/constants";
import Link from "next/link";
import { PhotoGallery } from "./PhotoGallery";
import { ItineraryDetails } from "./ItineraryDetails";
import { Associations } from "./Associations";
import { toast } from "react-toastify";
import { IoMdArrowRoundBack } from "react-icons/io";

const Add_Itinerary = ({ type }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const instance = axiosInstance();

  // Main form state
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    card_description: "",
    trip_highlight: "",
    difficulty_level: "",
    meta_title: "",
    meta_description: "",
    meta_keyword: "",
    require_login: false,
    exclusive_experience: false,
    best_of_indian_wildlife: false,
    classic_journeys: false,
    experience: false,
    full_section: false,
    destination_ids: [],
    hotel_ids: [],
    addon_ids: [],
    season_ids: [],
    travel_by_interest_ids: [],
    type_of_holiday_ids: [],
    itinerary_days: [],
  });

  const [bannerImage, setBannerImage] = useState(null);
  const [cardImage, setCardImage] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [cardPreview, setCardPreview] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [existingGallery, setExistingGallery] = useState([]);
  const [deleteGalleryIds, setDeleteGalleryIds] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Options for associations
  const [destinations, setDestinations] = useState([]);
  const [holidayTypes, setHolidayTypes] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [addons, setAddons] = useState([]);
  const [travelInterests, setTravelInterests] = useState([]);

  /* ---------------------------
     Data Fetching
  --------------------------- */
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [
          destRes,
          hotelRes,
          seasonRes,
          interestRes,
          holidayRes,
          addonsRes,
        ] = await Promise.all([
          instance.get("/destinations?getAll=true"),
          instance.get("/hotels?getAll=true"),
          instance.get("/seasons?getAll=true"),
          instance.get("/travelByInterests?getAll=true"),
          instance.get("/typeOfHoliday?getAll=true"),
          instance.get("/addons?getAll=true"),
        ]);
        setDestinations(destRes.data.data || []);
        setHolidayTypes(holidayRes.data.data || []);
        setSeasons(seasonRes.data.data || []);
        setHotels(hotelRes.data.data || []);
        setAddons(addonsRes.data.data || []);
        setTravelInterests(interestRes.data.data || []);
      } catch (error) {
        console.log("Error fetching options", error);
      }
    };
    fetchOptions();
  }, []);

  useEffect(() => {
    if (id) {
      const fetchItinerary = async () => {
        try {
          const response = await instance.get(`/itinerary?id=${id}`);
          if (response.data.success) {
            const data = response.data.data;
            setFormData({
              name: data.name || "",
              slug: data.slug || "",
              description: data.description || "",
              card_description: data.card_description || "",
              trip_highlight: data.trip_highlight || "",
              difficulty_level: data.difficulty_level || "",
              meta_title: data.meta_title || "",
              meta_description: data.meta_description || "",
              meta_keyword: data.meta_keyword || "",
              require_login: data.require_login || false,
              exclusive_experience: data.exclusive_experience || false,
              best_of_indian_wildlife: data.best_of_indian_wildlife || false,
              classic_journeys: data.classic_journeys || false,
              experience: data.experience || false,
              full_section: data.full_section || false,
              destination_ids: data.destinations?.map((d) => d.id) || [],
              hotel_ids: data.hotels?.map((h) => h.id) || [],
              addon_ids: data.addons?.map((a) => a.id) || [],
              season_ids: data.seasons?.map((s) => s.id) || [],
              travel_by_interest_ids:
                data.travelByInterests?.map((t) => t.id) || [],
              type_of_holiday_ids: data.typeOfHolidays?.map((h) => h.id) || [],
              itinerary_days: data.days || [],
            });
            if (data.banner_image)
              setBannerPreview(Fileurl + data.banner_image);
            if (data.card_image) setCardPreview(Fileurl + data.card_image);
            setExistingGallery(data.photoGallery || []);
          }
        } catch (error) {
          console.log("Failed to fetch itinerary", error);
        }
      };
      fetchItinerary();
    }
  }, [id]);

  /* ---------------------------
     Handlers
  --------------------------- */

  // Helper function to generate slug from name
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/&/g, "and")
      .replace(/,/g, "-")
      .replace(/\s+/g, "-");
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let updatedValue = value;
    if (name === "slug") {
      // Convert to lowercase and allow only a-z, 0-9, and hyphens
      updatedValue = value.toLowerCase().replace(/[^a-z0-9-]/g, "");
      setFormData({ ...formData, [name]: updatedValue });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : updatedValue,
      }));
    }
  };

  const handleDescriptionChange = (field) => (value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field, id) => {
    setFormData((prev) => {
      const currentIds = prev[field];
      if (currentIds.includes(id)) {
        return { ...prev, [field]: currentIds.filter((item) => item !== id) };
      } else {
        return { ...prev, [field]: [...currentIds, id] };
      }
    });
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          bannerImage: "Please select a valid image file",
        }));
      } else {
        setBannerImage(file);
        setBannerPreview(URL.createObjectURL(file));
        setErrors((prev) => ({ ...prev, bannerImage: null }));
      }
    }
  };

  const handleCardChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          cardImage: "Please select a valid image file",
        }));
      } else {
        setCardImage(file);
        setCardPreview(URL.createObjectURL(file));
        setErrors((prev) => ({ ...prev, cardImage: null }));
      }
    }
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files);
    const validImages = files.filter((file) => file.type.startsWith("image/"));
    if (validImages.length < files.length) {
      setErrors((prev) => ({
        ...prev,
        galleryImages: "All files must be valid images",
      }));
    } else {
      const newGalleryImages = validImages.map((file) => ({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`, // unique id
        file, // store the raw File
        preview: URL.createObjectURL(file),
      }));
      setGalleryImages((prev) => [...prev, ...newGalleryImages]);
      setErrors((prev) => ({ ...prev, galleryImages: null }));
    }
  };

  const handleBannerRemove = () => {
    setBannerImage(null);
    setBannerPreview(null);
  };

  const handleCardRemove = () => {
    setCardImage(null);
    setCardPreview(null);
  };

  const handleGalleryRemove = (id) => {
    setGalleryImages((prev) => {
      const imageToRemove = prev.find((img) => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const handleExistingGalleryRemove = (galleryId) => {
    setDeleteGalleryIds((prev) => [...prev, galleryId]);
    setExistingGallery((prev) => prev.filter((img) => img.id !== galleryId));
  };

  const addDay = () => {
    setFormData((prev) => ({
      ...prev,
      itinerary_days: [
        ...prev.itinerary_days,
        {
          day: "",
          location: "",
          latitude: "",
          longitude: "",
          day_description: "",
        },
      ],
    }));
  };

  const removeDay = (index) => {
    setFormData((prev) => ({
      ...prev,
      itinerary_days: prev.itinerary_days.filter((_, i) => i !== index),
    }));
  };

  const handleDayChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedDays = [...prev.itinerary_days];
      updatedDays[index][field] = value;
      return { ...prev, itinerary_days: updatedDays };
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.slug.trim()) newErrors.slug = "Slug is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      toast.warning("Please fill all required fields");
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      const formPayload = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key === "itinerary_days") {
          // Instead of appending multiple keys like itinerary_days[0],
          // append a single key "itinerary_days" with the JSON stringified array.
          formPayload.append(key, JSON.stringify(formData.itinerary_days));
        } else if (
          [
            "destination_ids",
            "hotel_ids",
            "addon_ids",
            "season_ids",
            "travel_by_interest_ids",
            "type_of_holiday_ids",
          ].includes(key)
        ) {
          // Always send associations as JSON strings
          formPayload.append(key, JSON.stringify(formData[key]));
        } else if (Array.isArray(formData[key])) {
          // For other arrays, if any, append each value (if required)
          formData[key].forEach((id) => formPayload.append(key, id));
        } else {
          formPayload.append(key, formData[key]);
        }
      });
      if (bannerImage) formPayload.append("banner_image", bannerImage);
      if (cardImage) formPayload.append("card_image", cardImage);
      galleryImages.forEach((image) =>
        formPayload.append("gallery", image.file)
      );
      if (type === "Edit" && deleteGalleryIds.length > 0) {
        formPayload.append(
          "delete_gallery_ids",
          JSON.stringify(deleteGalleryIds)
        );
      }
      const response = await instance[type === "Edit" ? "put" : "post"](
        `/itinerary${type === "Edit" ? `?id=${id}` : ""}`,
        formPayload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        router.push("/admin/itineraries");
      }
    } catch (error) {
      console.log("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">{type} Itinerary</h2>
          <Link
            href="/admin/itineraries"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack />
          </Link>
        </div>
        <form onSubmit={handleSubmit}>
          <Tabs>
            <TabList className="flex border-b mb-4">
              <Tab
                className="px-4 py-2 cursor-pointer text-[#12344d] font-medium focus:outline-none"
                selectedClassName="bg-blue-500 text-white"
              >
                Itinerary Details
              </Tab>
              <Tab
                className="px-4 py-2 cursor-pointer text-[#12344d] font-medium focus:outline-none"
                selectedClassName="bg-blue-500 text-white"
              >
                Associations
              </Tab>
              <Tab
                className="px-4 py-2 cursor-pointer text-[#12344d] font-medium focus:outline-none"
                selectedClassName="bg-blue-500 text-white"
              >
                Photo Gallery
              </Tab>
            </TabList>

            <TabPanel>
              <ItineraryDetails
                formData={formData}
                errors={errors}
                handleInputChange={handleInputChange}
                handleDescriptionChange={handleDescriptionChange}
                bannerPreview={bannerPreview}
                handleBannerChange={handleBannerChange}
                handleBannerRemove={handleBannerRemove}
                cardPreview={cardPreview}
                handleCardChange={handleCardChange}
                handleCardRemove={handleCardRemove}
                addDay={addDay}
                removeDay={removeDay}
                handleDayChange={handleDayChange}
              />
            </TabPanel>

            <TabPanel>
              <Associations
                formData={formData}
                handleCheckboxChange={handleCheckboxChange}
                destinations={destinations}
                hotels={hotels}
                seasons={seasons}
                travelInterests={travelInterests}
                holidayTypes={holidayTypes}
                addons={addons}
              />
            </TabPanel>

            <TabPanel>
              <PhotoGallery
                galleryImages={galleryImages}
                errors={errors}
                handleGalleryChange={handleGalleryChange}
                handleGalleryRemove={handleGalleryRemove}
                existingGallery={existingGallery}
                handleExistingGalleryRemove={handleExistingGalleryRemove}
              />
            </TabPanel>
          </Tabs>
          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-[#12344d] text-white py-2 px-6 rounded hover:bg-[#225a81] transition duration-300 flex items-center gap-2 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? (
                <ButtonLoader />
              ) : type === "Edit" ? (
                "Update Itinerary"
              ) : (
                "Add Itinerary"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_Itinerary;
