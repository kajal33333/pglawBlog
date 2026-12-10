import Add_Itinerary from '@/app/components/itineraries/Add_Itinerary'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>

      <Add_Itinerary type={"Add"}/>
    </Suspense>
    </>
  )
}

export default page
