import Add_Travel from '@/app/components/authors/Add_authors'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <>
    <Suspense>
      <Add_Travel type="Edit"/>
    </Suspense>
    </>
  )
}

export default page