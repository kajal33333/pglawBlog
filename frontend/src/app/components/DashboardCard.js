"use client";

import React from "react";
import {
  FaMapMarkedAlt,
  FaHeart,
  FaPlane,
  FaHotel,
  FaSuitcase,
  FaSnowflake,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

const iconMapping = {
  itineraries: <FaMapMarkedAlt className="text-blue-500 text-3xl" />,
  travelByInterest: <FaHeart className="text-pink-500 text-3xl" />,
  destinations: <FaPlane className="text-green-500 text-3xl" />,
  hotels: <FaHotel className="text-purple-500 text-3xl" />,
  holidaysType: <FaSuitcase className="text-yellow-500 text-3xl" />,
  seasons: <FaSnowflake className="text-cyan-500 text-3xl" />,
};

const DashboardCard = ({ data }) => {
  return (
    <>
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={item.route}
              className="cursor-pointer bg-white rounded-2xl shadow-md border border-gray-200 flex items-center gap-4 p-4"
            >
              {iconMapping[item.type] || null}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-700">
                  {item.value}
                </h3>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default DashboardCard;
