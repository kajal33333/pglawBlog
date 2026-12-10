import Add_author from '@/app/components/authors/Add_authors'

import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Add_author type="Add"/>
    </Suspense>
    </>
  )
}

export default page