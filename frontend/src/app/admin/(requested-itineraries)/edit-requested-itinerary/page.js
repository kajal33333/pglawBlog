import UpdateRequestedItinerary from '@/app/components/RequestedItineraires/UpdateRequestedItinerary'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <UpdateRequestedItinerary type={"Edit"} />
    </Suspense>
    </>
  )
}

export default page
