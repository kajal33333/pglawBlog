'use client';
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { Baseurl } from '@/utils/constants';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const ResetPassword = () => {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const otpRefs = useRef([]);
  const router=useRouter()

  const handleOtpChange = (index, e) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // Only allow digits
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);
    if (value && index < otp.length - 1) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (otp.some((digit) => digit === '')) {
      setError('Please enter the complete 6-digit OTP.');
      return;
    }
    if (newPassword.length < 5) {
      setError('Password must be at least 5 characters.');
      return;
    }
    setError('');
    const otpCode = otp.join('');
    try {
      const response =await axios.post(Baseurl+"/users/reset-password",{
        email:emailParam,
        otp:otpCode,
        newPassword
      })
      if(response?.data?.success){
        toast.success(response?.data?.message)
        router.push("/login")
      }
        
    } catch (error) {
        console.log(error)
        toast.error(error?.response?.data?.message)
    }
  };

  return (
    <section className="bg-white">
      <div className="flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full p-6 bg-white rounded-lg shadow md:mt-0 sm:max-w-md sm:p-8">
          <h1 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
            Reset Your Password
          </h1>
          <p className="font-light text-gray-500">
            Enter the OTP sent to your email and set your new password.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Email (disabled) */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Your Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={emailParam}
                disabled
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>
            {/* OTP Inputs */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Enter OTP
              </label>
              <div className="flex justify-center space-x-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className=" w-12 h-12 text-center border border-gray-300 rounded-lg text-2xl"
                    ref={(el) => (otpRefs.current[index] = el)}
                    required
                  />
                ))}
              </div>
            </div>
            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                placeholder="Enter new password"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full text-white bg-[#12344d] hover:bg-[#225a81] focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              Reset Password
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

export default ResetPassword;
