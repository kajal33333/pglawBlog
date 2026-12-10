import Addons from "@/app/components/users/Users";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Addons />
      </Suspense>
    </>
  );
};

export default page;
