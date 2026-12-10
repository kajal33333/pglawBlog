import Category from "@/app/components/category/category";

import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Category/>
      </Suspense>
    </>
  );
};

export default page;
