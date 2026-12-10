import Add_Addons from '@/app/components/users/Add_users'
import React, { Suspense } from 'react'


const page = () => {
  return (
    <>
    <Suspense>
      <Add_Addons type="Edit"/>
    </Suspense>
    </>
  )
}

export default page
