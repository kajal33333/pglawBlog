import ResetPassword from '@/app/components/ResetPassword'
import React, { Suspense } from 'react'

export async function generateMetadata({ params }) {
  return {
    title: " Reset Password - Royal Expeditions",
  };
}

const page = () => {
  return (
    <>
    <Suspense>
      <ResetPassword/>
    </Suspense>
    </>
  )
}

export default page
