import ForgotPassword from '@/app/components/ForgotPassword'
import React from 'react'

export async function generateMetadata({ params }) {
  return {
    title: " Forgot Password - Royal Expeditions",
  };
}

const page = () => {
  return (
    <>
      <ForgotPassword/>
    </>
  )
}

export default page
