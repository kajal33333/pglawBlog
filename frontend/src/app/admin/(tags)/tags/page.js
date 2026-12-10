import Tags from "@/app/components/tags/Tag";

import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Tags />
      </Suspense>
    </>
  );
};

export default page;
