import Add_Media from '@/app/components/media/Add_media'
import React, { Suspense } from 'react'



const page = () => {
  return (
    <>
    <Suspense>

      <Add_Media type={"Add"} />
    </Suspense>
    </>
  )
}

export default page