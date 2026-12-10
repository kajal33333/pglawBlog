
import Posts from "@/app/components/post/post";

import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Posts />
      </Suspense>
    </>
  );
};

export default page;
