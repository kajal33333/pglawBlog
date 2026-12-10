import Update_CustomizedItinerary from '@/app/components/CustomizedItineraries/Update_CustomizedItinerary'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Update_CustomizedItinerary type={"Edit"}/>
    </Suspense>
    </>
  )
}

export default page
