'use client'
import React, { useState } from "react";
import Link from 'next/link';
import axios from "axios";
import { Baseurl } from "@/utils/constants";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";


const ForgotPassword = () => {

  const [email, setEmail] = useState("");
  const router=useRouter()
  
  const handleSubmit =async(e)=>{
    e.preventDefault()
    try {
      const response =await axios.post(Baseurl+"/users/forgot-password",{email})
      if(response?.data?.success){
        toast.success(response?.data?.message)
        router.push(`/reset-password?email=${email}`)
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message)
    }

  }

  return (
    <section className="">
      <div className="flex flex-col items-center justify-center  py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full p-6 bg-white rounded-lg shadow md:mt-0 sm:max-w-md sm:p-8">
          <h1 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
            Forgot your password?
          </h1>
          <p className="font-light text-gray-500">
          Forgot your password? Enter your email and we'll send you an OTP.
          </p>
          <form className="mt-4 space-y-4 lg:mt-5 md:space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Your email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e)=>{
                  setEmail(e.target.value)
                }}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                placeholder="name@company.com"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full text-white bg-[#12344d] hover:bg-[#225a81] focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              Reset password
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/login" className="text-sm font-medium text-[#12344d] hover:underline">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;
