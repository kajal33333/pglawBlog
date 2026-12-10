import SignupForm from '@/app/components/SignupForm'
import React from 'react'

export async function generateMetadata({ params }) {
  return {
    title: " Signup - Royal Expeditions",
  };
}

const page = () => {
  return (
    <>
      <SignupForm/>
    </>
  )
}

export default page
