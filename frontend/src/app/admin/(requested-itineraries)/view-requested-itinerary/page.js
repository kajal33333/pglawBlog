import UpdateRequestedItinerary from '@/app/components/RequestedItineraires/UpdateRequestedItinerary'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>

      <UpdateRequestedItinerary type={"View"} />
    </Suspense>
    </>
  )
}

export default page
