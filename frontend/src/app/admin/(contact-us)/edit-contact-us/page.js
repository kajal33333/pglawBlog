import UpdateContactUs from '@/app/components/ContactUs/UpdateContactUs'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <UpdateContactUs type={"Edit"} />
    </Suspense>
    </>
  )
}

export default page
