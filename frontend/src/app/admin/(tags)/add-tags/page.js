import Add_Tags from '@/app/components/tags/Add_tag'

import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Add_Tags type="Add"/>
    </Suspense>
    </>
  )
}

export default page
