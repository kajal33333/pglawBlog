
import Add_author from '@/app/components/authors/Add_authors'

import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Add_author type="Edit"/>
    </Suspense>
    </>
  )
}

export default page