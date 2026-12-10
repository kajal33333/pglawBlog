import Add_Post from '@/app/components/post/Add_Posts'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Add_Post type={"Edit"} />
    </Suspense>
    </>
  )
}

export default page
