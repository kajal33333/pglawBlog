import React, { Suspense } from 'react'

import Add_Post from '@/app/components/post/Add_Posts'
const page = () => {
  return (
    <>
    <Suspense>
      <Add_Post type={"Add"} />
    </Suspense>
    </>
  )
}

export default page
