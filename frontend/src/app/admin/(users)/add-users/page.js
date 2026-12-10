import React, { Suspense } from 'react'
import Add_Addons from '@/app/components/users/Add_users'

const page = () => {
  return (
    <>
    <Suspense>

      <Add_Addons type={"Add"} />
    </Suspense>
    </>
  )
}

export default page