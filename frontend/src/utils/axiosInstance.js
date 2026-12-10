


"use client";

import axios from "axios";
import { deleteCookie, getCookie } from "cookies-next";
import { toast } from "react-toastify";
import { Baseurl } from "./constants";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

const createAxiosInstance = () => {
  const router = useRouter();

  const instance = useMemo(() => {
    const axiosClient = axios.create({
      baseURL: Baseurl,
      headers: {
        Accept: "application/json",
      },
    });

    // Read the latest token before every request.
    axiosClient.interceptors.request.use(
      (config) => {
        const token = getCookie("token");

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        } else {
          delete config.headers.Authorization;
        }

        // Let the browser set the multipart boundary automatically.
        if (
          typeof FormData !== "undefined" &&
          config.data instanceof FormData
        ) {
          delete config.headers["Content-Type"];
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // Centralized API error handling.
    axiosClient.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const statusCode = error.response.status;
          const errorData = error.response.data;

          if (statusCode === 401) {
            toast.error(
              errorData?.message || "Unauthorized! Please login again."
            );

            deleteCookie("token");
            deleteCookie("user");
            router.push("/login");
          } else if (statusCode === 404) {
            toast.error(errorData?.message || "Resource not found!");
          } else if (statusCode === 500) {
            toast.error(
              errorData?.message ||
                "Internal server error. Please try again later."
            );
          } else if (statusCode === 403) {
            toast.error(errorData?.message || "Access Denied!");
          } else {
            toast.error(errorData?.message || "Something went wrong!");
          }
        } else if (error.request) {
          toast.error(
            "No response from server. Please check your network connection."
          );
        } else {
          toast.error(error.message || "Something went wrong!");
        }

        return Promise.reject(error);
      }
    );

    return axiosClient;
  }, [router]);

  return instance;
};

export default createAxiosInstance;
